// Automated part of the CLAUDE.md §10 checklist for videos/<slug>/beats.json.
// Usage: npm run check -- <slug>
import fs from "node:fs";
import path from "node:path";

const slug = process.argv[2];
const dir = path.resolve(import.meta.dirname, "..", "videos", slug ?? "");
const B = JSON.parse(fs.readFileSync(path.join(dir, "beats.json"), "utf8"));
const W = JSON.parse(fs.readFileSync(path.join(dir, "words.json"), "utf8"));
const fps = B.fps;
const beats = [...B.beats].sort((a, b) => a.frame - b.frame);
const end = B.durationInFrames; // story part; the end card is appended after it
let ok = true;
const fail = (m) => ((ok = false), console.log("✗ " + m));
const pass = (m) => console.log("✓ " + m);

// 1. No frame unchanged > 2 s (beats, section swaps and camera moves count as changes).
const changes = [...new Set([...beats.map((b) => b.frame), ...B.sections.map((s) => s.start), 0, end])].sort((a, b) => a - b);
const gaps = changes.slice(1).map((c, i) => [changes[i], c - changes[i]]).filter(([, g]) => g > 2 * fps);
gaps.length ? gaps.forEach(([at, g]) => fail(`${(g / fps).toFixed(1)} s with no beat after frame ${at} (${(at / fps).toFixed(1)} s)`)) : pass("no hold longer than 2 s");

// 2. Beats land on their words (beat should be 0–3 frames before the word starts).
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
let off = 0;
for (const b of beats.filter((b) => b.word)) {
  const cands = W.filter((w) => norm(w.word) === norm(b.word));
  if (!cands.length) { fail(`beat @${b.frame} word "${b.word}" not in words.json`); off++; continue; }
  const best = cands.reduce((a, w) => (Math.abs(w.start * fps - b.frame) < Math.abs(a.start * fps - b.frame) ? w : a));
  const d = Math.round(best.start * fps - b.frame);
  if (d < 0 || d > 4) { fail(`beat @${b.frame} "${b.word}" is ${d} frames from its word (want 2 early)`); off++; }
}
if (!off) pass("all word-tagged beats land 0–4 frames before their word");

// 3. Cuts.
const cuts = beats.filter((b) => b.cut).length;
cuts <= 4 ? pass(`${cuts} hard cuts (≤ 4)`) : fail(`${cuts} hard cuts (> 4)`);

// 4. Headers.
const titled = B.sections.filter((s) => s.header);
const kw = titled.length && /\{[^}]+\}/.test(titled[0].header);
kw ? pass("title has a {keyword}") : fail("first header has no {keyword}");

// 5. Length (story + end card).
let endFrames = 0;
if (B.endCard) {
  const cover = B.endCard.cover ?? "book-cover.png";
  const rec = B.endCard.recording ?? "profile-recording.mp4";
  fs.existsSync(path.join(dir, cover)) ? pass(`end card cover ${cover} found`) : console.log(`! end card cover ${cover} missing → placeholder`);
  fs.existsSync(path.join(dir, rec)) ? pass(`end card recording ${rec} found`) : console.log(`! end card recording ${rec} missing → placeholder`);
  // Recording length is only known at render time; assume the configured or default value.
  endFrames = (B.endCard.coverFrames ?? 90) + (B.endCard.recordingFrames ?? 120);
}
const secs = (B.durationInFrames + endFrames) / fps;
const msg = `length ${secs.toFixed(1)} s (story ${(B.durationInFrames / fps).toFixed(1)} s + end card ~${(endFrames / fps).toFixed(1)} s)`;
secs <= 40 ? pass(msg) : fail(msg + " > 40 s max");
const lastWord = W.at(-1).end;
lastWord * fps <= B.durationInFrames ? pass(`voiceover (${lastWord}s) ends inside the video`) : fail(`voiceover runs to ${lastWord}s, past the end`);

console.log(ok ? "\nAll automated checks passed. Still check by eye: outlines, faces vs text, bottom 15%, reference feel." : "\nSome checks failed.");
process.exitCode = ok ? 0 : 1;
