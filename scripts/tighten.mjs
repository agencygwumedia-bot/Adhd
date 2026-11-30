// Remove silences from the voiceover while keeping the flow, then retime words.json (and beats.json if present).
// Usage: npm run tighten -- <slug>
//
// - Every silence ≥ 0.12 s (below -50 dB) is shrunk to a short pause:
//   after . ! ?  → 0.15 s, after , ; :  → 0.11 s, otherwise → 0.08 s. Leading/trailing silence is trimmed.
// - Glitch-free splicing: cuts are made only inside the detected silence, at least MARGIN away from
//   speech on both sides (so soft word tails and onsets are never clipped), at the quietest sample
//   nearby, and the two sides are joined with a 20 ms equal-power crossfade (no dip, no click).
// - Writes videos/<slug>/voiceover.tight.wav and points beats.json at it.
// - Originals are kept: words.raw.json (and beats.raw.json) are saved on the first run, and every run
//   starts from them.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const slug = process.argv[2];
if (!slug) throw new Error("Usage: npm run tighten -- <slug>");
const dir = path.join(ROOT, "videos", slug);
const P = (f) => path.join(dir, f);
const ff = (args, opts = {}) => execFileSync("npx", ["remotion", "ffmpeg", "-hide_banner", ...args], { cwd: ROOT, maxBuffer: 1 << 30, ...opts });

const NOISE_DB = -50;
const MIN_SIL = 0.12;
const KEEP = { sentence: 0.15, comma: 0.11, word: 0.08 };
const MARGIN = 0.03; // never cut closer than this to speech
const XFADE = 0.02;
const SR = 44100;

// ---- originals
if (!fs.existsSync(P("words.raw.json"))) fs.copyFileSync(P("words.json"), P("words.raw.json"));
const hasBeats = fs.existsSync(P("beats.json")) || fs.existsSync(P("beats.raw.json"));
if (hasBeats && !fs.existsSync(P("beats.raw.json"))) fs.copyFileSync(P("beats.json"), P("beats.raw.json"));
const words = JSON.parse(fs.readFileSync(P("words.raw.json"), "utf8"));
const beats = hasBeats ? JSON.parse(fs.readFileSync(P("beats.raw.json"), "utf8")) : null;
const srcName =
  beats?.audio && !beats.audio.includes(".tight.") ? beats.audio : ["voiceover.mp3", "voiceover.wav", "voiceover.m4a"].find((f) => fs.existsSync(P(f)));

// ---- decode to mono 16-bit PCM (Remotion's bundled ffmpeg only muxes WAV)
const tmp = P(".decode.wav");
ff(["-loglevel", "error", "-y", "-i", P(srcName), "-ac", "1", "-ar", String(SR), "-c:a", "pcm_s16le", tmp], { stdio: "inherit" });
const wavIn = fs.readFileSync(tmp);
fs.rmSync(tmp);
let off = 12;
while (wavIn.toString("ascii", off, off + 4) !== "data") off += 8 + wavIn.readUInt32LE(off + 4);
const dataLen = wavIn.readUInt32LE(off + 4);
const pcm = new Float32Array(dataLen / 2);
for (let i = 0; i < pcm.length; i++) pcm[i] = wavIn.readInt16LE(off + 8 + i * 2) / 32768;
const total = pcm.length / SR;

// ---- detect silences
// silencedetect reports on stderr
const detOut = execFileSync(
  "sh",
  ["-c", `npx remotion ffmpeg -hide_banner -i "${P(srcName)}" -af silencedetect=noise=${NOISE_DB}dB:d=${MIN_SIL} -f null - 2>&1`],
  { cwd: ROOT, encoding: "utf8" },
);
const sil = [];
let s0 = null;
for (const line of detOut.split("\n")) {
  const a = line.match(/silence_start: ([\d.]+)/);
  const b = line.match(/silence_end: ([\d.]+)/);
  if (a) s0 = +a[1];
  if (b && s0 !== null) {
    sil.push([s0, +b[1]]);
    s0 = null;
  }
}
if (s0 !== null) sil.push([s0, total]);

// ---- decide what to keep of each silence
// Whisper smears word ends into the following silence, so look at the last word that STARTS before it.
const lastWordBefore = (t) => [...words].reverse().find((w) => w.start < t);
// Quietest point (lowest 5 ms RMS) within [a, b], so each splice sits in the deepest part of the gap.
const quietest = (a, b) => {
  const win = Math.round(0.005 * SR);
  let best = a;
  let bestE = Infinity;
  for (let t = a; t <= b; t += 0.002) {
    const i0 = Math.round(t * SR);
    let e = 0;
    for (let i = i0 - win; i < i0 + win; i++) e += (pcm[i] ?? 0) ** 2;
    if (e < bestE) (bestE = e), (best = t);
  }
  return best;
};
const cuts = []; // [start, end] removed
for (const [a, b] of sil) {
  const leading = a <= 0.05;
  const trailing = b >= total - 0.05;
  let keep;
  if (leading) keep = 0.04;
  else if (trailing) keep = 0.15;
  else {
    const w = lastWordBefore(a)?.word ?? "";
    keep = /[.!?]["”]?$/.test(w) ? KEEP.sentence : /[,;:]["”]?$/.test(w) ? KEEP.comma : KEEP.word;
  }
  keep = Math.max(keep, 2 * MARGIN + XFADE);
  if (b - a <= keep + 0.02) continue;
  if (leading) cuts.push([0, b - keep]);
  else if (trailing) cuts.push([a + keep, total]);
  else {
    // remove (b - a - keep) seconds; place the removed block where the gap is quietest, but stay MARGIN from speech
    const len = b - a - keep;
    const lo = a + MARGIN;
    const hi = b - MARGIN - len;
    const mid = quietest(lo + len / 2, hi + len / 2) - len / 2;
    const c0 = Math.max(lo, Math.min(hi, mid));
    cuts.push([c0, c0 + len]);
  }
}

// ---- splice audio: kept segments joined by equal-power crossfades (overlap-add) of XFADE seconds.
// Each kept segment is extended by XFADE/2 into the removed region on both sides so the overlap is
// made of real (near-silent) audio, and the timeline stays exact: total = sum(kept) .
const kept = [];
let t = 0;
for (const [a, b] of cuts) {
  if (a > t) kept.push([t, a]);
  t = b;
}
if (t < total) kept.push([t, total]);
const xN = Math.round(XFADE * SR);
const half = Math.floor(xN / 2);
const lens = kept.map(([a, b]) => Math.round(b * SR) - Math.round(a * SR));
const out = new Float32Array(lens.reduce((n, l) => n + l, 0));
let o = 0;
kept.forEach(([a, b], k) => {
  const i0 = Math.round(a * SR);
  const i1 = Math.round(b * SR);
  const preX = k > 0 ? half : 0; // overlap with previous segment
  const postX = k < kept.length - 1 ? xN - half : 0;
  for (let i = i0 - preX; i < i1 + postX; i++) {
    let g = 1;
    if (i < i0 + (xN - preX) && k > 0) g = Math.sin(((i - (i0 - preX)) / xN) * (Math.PI / 2)); // fade in over xN
    if (i >= i1 + postX - xN && k < kept.length - 1) g *= Math.cos(((i - (i1 + postX - xN)) / xN) * (Math.PI / 2)); // fade out over xN
    const oi = o + (i - i0);
    if (oi >= 0 && oi < out.length) out[oi] += (pcm[i] ?? 0) * g;
  }
  o += i1 - i0;
});

// 5 ms fade at the very start and end so the file never starts/stops on a non-zero sample
const edgeN = Math.round(0.005 * SR);
for (let i = 0; i < edgeN; i++) {
  out[i] *= i / edgeN;
  out[out.length - 1 - i] *= i / edgeN;
}

// 16-bit PCM WAV
const wav = Buffer.alloc(44 + out.length * 2);
wav.write("RIFF", 0);
wav.writeUInt32LE(36 + out.length * 2, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(SR, 24);
wav.writeUInt32LE(SR * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(out.length * 2, 40);
for (let i = 0; i < out.length; i++) wav.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(out[i] * 32767))), 44 + i * 2);
fs.writeFileSync(P("voiceover.tight.wav"), wav);
const newTotal = out.length / SR;

// ---- time map old → new
const map = (time) => {
  let removed = 0;
  for (const [a, b] of cuts) {
    if (time >= b) removed += b - a;
    else if (time > a) return a - removed; // inside a cut → snap to the splice point
    else break;
  }
  return time - removed;
};
const r3 = (x) => Math.round(x * 1000) / 1000;
const newWords = words.map((w) => ({ word: w.word, start: r3(map(w.start)), end: r3(map(w.end)) }));
fs.writeFileSync(P("words.json"), JSON.stringify(newWords, null, 1));

// ---- retime beats
const fps = beats?.fps ?? 30;
const mapF = (f) => Math.max(0, Math.round(map(f / fps) * fps));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
const durationInFrames = Math.ceil(newTotal * fps);
if (beats) {

for (const b of beats.beats) {
  const mapped = mapF(b.frame);
  if (b.word) {
    // re-snap to the word (2 frames early), choosing the occurrence nearest the mapped time
    const cands = newWords.filter((w) => norm(w.word) === norm(b.word));
    if (cands.length) {
      const best = cands.reduce((x, w) => (Math.abs(w.start * fps - mapped) < Math.abs(x.start * fps - mapped) ? w : x));
      b.frame = Math.max(0, Math.round(best.start * fps) - 2);
      continue;
    }
  }
  b.frame = mapped;
}
for (const b of beats.beats) for (const fx of b.fx ?? []) if (fx.until !== undefined) fx.until = Math.min(durationInFrames, mapF(fx.until));
// keep sections aligned with the first beat at/after their old start
const raw = JSON.parse(fs.readFileSync(P("beats.raw.json"), "utf8"));
const rawSections = raw.sections;
const rawBeats = raw.beats;
beats.sections.forEach((s, i) => {
  const idx = rawBeats.findIndex((b) => b.frame === rawSections[i].start);
  s.start = idx >= 0 ? beats.beats[idx].frame : mapF(rawSections[i].start);
});

beats.audio = "voiceover.tight.wav";
beats.durationInFrames = durationInFrames;
fs.writeFileSync(P("beats.json"), JSON.stringify(beats, null, 2) + "\n");
}

const removed = total - newTotal;
console.log(`${sil.length} silences found, ${cuts.length} shortened. ${total.toFixed(2)} s → ${newTotal.toFixed(2)} s (−${removed.toFixed(2)} s)`);
console.log(`Wrote voiceover.tight.wav, words.json${beats ? ", beats.json" : ""} (originals kept as *.raw.json). ${durationInFrames} frames @${fps}fps`);
fs.writeFileSync(P("cuts.json"), JSON.stringify(cuts.map(([a, b]) => [r3(a), r3(b)]), null, 1));
