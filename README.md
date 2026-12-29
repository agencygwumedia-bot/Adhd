# ADHD explainer videos

Short vertical (1080×1920, 30 fps) cartoon explainers about ADHD, built and rendered with [Remotion](https://www.remotion.dev).
Format, art style, timings and content rules are specified in [`CLAUDE.md`](CLAUDE.md). Read it first.

## Layout

| Path | What |
| --- | --- |
| `src/characters` | Host, Friend, Brain, Partner, Boss puppets (SVG, pose/eyes/mouth props) |
| `src/fx` | PopIn, SlideIn, GreyOut, Glow, GhostTwin, DashedLabel, bubbles, Stamp, Particles, camera moves |
| `src/props` | Flat SVG props (laptop, clock, battery, bars, melon, quest props, …), registered in `registry.tsx` |
| `src/beats` | Renders `beats.json` + `words.json` into a video |
| `src/endcard` | Book cover → profile recording with a red circle |
| `videos/<slug>/` | Per-video inputs: `script.txt`, `voiceover.mp3`, `words.json`, `beats.json` |
| `scripts/` | `transcribe`, `tighten`, `check`, `render`; `generators/` builds beats files |
| `out/` | Rendered MP4s (git-ignored) |

## Making a video

```bash
npm ci
# 1. put script.txt and voiceover.mp3 in videos/<slug>/
npm run transcribe -- <slug>   # whisper.cpp → words.json (downloads ~1.5 GB on first run)
npm run tighten -- <slug>      # trims silences, writes voiceover.tight.wav, retimes words.json
# 2. write videos/<slug>/beats.json (see src/beats/types.ts, or copy a generator from scripts/generators)
npm run check -- <slug>        # CLAUDE.md §10 checklist
npm run render -- <slug>       # → out/<slug>.mp4   (add --preview for 480p)
```

Whisper sometimes mis-times or hallucinates the last words. Compare `words.json` with the audio's silence gaps and fix by hand before building beats.

### Rendering without Remotion's Chrome download

If `remotion render` fails with `ENOTFOUND remotion.media`, point it at a local Chromium:

```bash
npx remotion render src/index.ts Video out/<slug>.mp4 --props='{"slug":"<slug>"}' \
  --codec=h264 --audio-codec=aac --browser-executable=/path/to/chromium
```

## Videos so far

`task-paralysis`, `adhd-at-work`, `adhd-conversation`, `adhd-dolphining`, `adhd-explaining`, `adhd-friendships`, `adhd-in-love`,
`adhd-nightmares`, `adhd-opposites`, `adhd-love-language`, `adhd-watermelon`, `adhd-crush`, `adhd-ambitious`, `adhd-single`,
`adhd-sidequest`, `adhd-hidden-signs`.
