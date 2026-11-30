// Render videos/<slug> → out/<slug>.mp4 (runs the checklist first, renders anyway but reports).
// Usage: npm run render -- <slug>            full 1080×1920
//        npm run render -- <slug> --preview  480×854 preview → out/<slug>-480p.mp4
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const slug = process.argv[2];
const preview = process.argv.includes("--preview");
if (!slug || slug.startsWith("--")) throw new Error("Usage: npm run render -- <slug> [--preview]");
const ROOT = path.resolve(import.meta.dirname, "..");
try {
  execFileSync("node", ["scripts/check.mjs", slug], { cwd: ROOT, stdio: "inherit" });
} catch {
  console.log("(continuing to render despite failed checks)\n");
}
const out = `out/${slug}${preview ? "-480p" : ""}.mp4`;
// Preview: render at half size (540×960), then scale to 480×854. A direct 4/9 scale gives a
// fractional height, which Remotion rejects.
const renderTo = preview ? `out/.${slug}-540.mp4` : out;
execFileSync(
  "npx",
  [
    "remotion",
    "render",
    "src/index.ts",
    "Video",
    renderTo,
    `--props=${JSON.stringify({ slug })}`,
    "--codec=h264",
    "--audio-codec=aac",
    ...(preview ? ["--scale=0.5"] : []),
  ],
  { cwd: ROOT, stdio: "inherit" },
);
if (preview) {
  execFileSync(
    "npx",
    ["remotion", "ffmpeg", "-loglevel", "error", "-y", "-i", renderTo, "-vf", "scale=480:-2", "-c:v", "libx264", "-crf", "26", "-pix_fmt", "yuv420p", "-c:a", "copy", out],
    { cwd: ROOT, stdio: "inherit" },
  );
  fs.rmSync(path.join(ROOT, renderTo));
}
console.log(`\n→ ${out}`);
