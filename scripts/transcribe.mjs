// Transcribe videos/<slug>/voiceover.(mp3|wav) → videos/<slug>/words.json (word-level timestamps).
// Usage: npm run transcribe -- <slug>
//
// Uses whisper.cpp (installed once into ./whisper.cpp) through @remotion/install-whisper-cpp.
// Audio is converted to 16 kHz mono WAV with Remotion's bundled ffmpeg.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {
  downloadWhisperModel,
  installWhisperCpp,
  toCaptions,
  transcribe,
} from "@remotion/install-whisper-cpp";

const ROOT = path.resolve(import.meta.dirname, "..");
const WHISPER_DIR = path.join(ROOT, "whisper.cpp");
const WHISPER_VERSION = "1.5.5";
const MODEL = "medium.en";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: npm run transcribe -- <slug>");
  process.exit(1);
}
const dir = path.join(ROOT, "videos", slug);
const src = ["voiceover.mp3", "voiceover.wav", "voiceover.m4a"].map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));
if (!src) {
  console.error(`No voiceover.(mp3|wav|m4a) in ${dir}`);
  process.exit(1);
}

await installWhisperCpp({ to: WHISPER_DIR, version: WHISPER_VERSION });
await downloadWhisperModel({ model: MODEL, folder: WHISPER_DIR });

const wav = path.join(dir, ".voiceover.16k.wav");
execFileSync("npx", ["remotion", "ffmpeg", "-loglevel", "error", "-y", "-i", src, "-ar", "16000", "-ac", "1", wav], {
  cwd: ROOT,
  stdio: "inherit",
});

const scriptPath = path.join(dir, "script.txt");
// Feeding the script as the prompt helps whisper spell names/terms the way the script does.
const prompt = fs.existsSync(scriptPath) ? fs.readFileSync(scriptPath, "utf8").slice(0, 800) : undefined;

const output = await transcribe({
  inputPath: wav,
  whisperPath: WHISPER_DIR,
  whisperCppVersion: WHISPER_VERSION,
  model: MODEL,
  tokenLevelTimestamps: true,
  splitOnWord: true,
  ...(prompt ? { additionalArgs: [["--prompt", prompt]] } : {}),
});

const { captions } = toCaptions({ whisperCppOutput: output });
const words = captions
  .map((c) => ({ word: c.text.trim(), start: +(c.startMs / 1000).toFixed(3), end: +(c.endMs / 1000).toFixed(3) }))
  .filter((w) => w.word.length > 0);

fs.writeFileSync(path.join(dir, "words.json"), JSON.stringify(words, null, 1));
fs.writeFileSync(path.join(dir, "transcript.txt"), words.map((w) => w.word).join(" ") + "\n");
fs.rmSync(wav);
console.log(`Wrote ${words.length} words → videos/${slug}/words.json (last word ends ${words.at(-1)?.end}s)`);
