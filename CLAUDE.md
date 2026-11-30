# CLAUDE.md — ADHD Explainer Video Project

This project produces short vertical cartoon explainer videos about ADHD and neurodivergence, built and rendered with Remotion. The style is modeled on a reference channel (two reference MP4s live in `/reference`). We copy the FORMAT, PACING and MOTION LANGUAGE, but every character, color and end card is ORIGINAL to this page. Never trace or recreate the reference characters.

Read this whole file before any work. When in doubt about a visual decision, extract frames from `/reference` and match their feel.

---

## 1. Output specs

| Spec | Value |
| --- | --- |
| Canvas | 1080 × 1920 (9:16) |
| FPS | 30 |
| Length | Driven by the voiceover. Max 40 s |
| Codec | H.264 MP4, AAC audio |
| Audio | User's voiceover on top. Optional music bed at about -25 dB under it |

---

## 2. Inputs per video

The user provides, in `/videos/<slug>/`:
- `script.txt` — the narration text
- `voiceover.mp3` (or .wav) — the recorded narration
- Optional: `book-cover.png`, `profile-recording.mp4` for the end card

Pipeline for each video:
1. Transcribe `voiceover` with Whisper to get **word-level timestamps** → `words.json`.
2. Generate `beats.json` from the script + timestamps (schema in section 9).
3. Show the user a short beat table (time · header · what's on screen) before rendering.
4. Render 4–6 key still frames, compare them side by side with reference frames, fix issues.
5. Render the full MP4 to `/out/<slug>.mp4`.

---

## 3. Story structure (40 s)

Every video follows this arc. Scale proportionally if the voiceover is shorter.

| Part | Time | Header text | Purpose |
| --- | --- | --- | --- |
| Hook | 0–3 s | Video title, one keyword colored | Bold claim + one striking image |
| Example | 3–14 s | "Situation:" or similar | Host acts out the relatable problem |
| How it works | 14–27 s | "How it works:" + red parenthetical term, e.g. "(Time blindness)" | The Brain explains the mechanism with one diagram |
| Advice | 27–36 s | "Advice:" or "THE RULE:" | One concrete, named method |
| CTA | 36–40 s | none | Book cover → profile screen recording with red circle |

---

## 4. The editing style (most important section)

**One stage, almost no cuts.** The camera sits still on a flat background. Scenes change IN-FRAME: the header text swaps, characters slide in/out, props pop in, things fade grey. Use at most 3–4 hard cuts per 40 s video (e.g. a location gag like "cleans the whole kitchen instead", or the switch to the end card).

**Something changes every 1–2 seconds.** Every sentence, and often every clause, gets a new visual beat: a pose swap, an eye swap, a prop pop, a label, a zoom. A frame must never sit unchanged for more than 2 s. If a sentence has no visual, invent one (prop, label, eye change).

**Beats land on words.** Use `words.json` so a beat starts on the exact word it illustrates (the prop appears ON "email", not near it). Offset beats 2 frames early so they feel snappy.

**Header text = chapter marker.** A header holds for its whole section, then swaps instantly (no animation, or a 4-frame crossfade). This replaces transitions.

**Characters are puppets, not tweened.** Poses SNAP between drawings with zero in-between frames. Movement comes from swapping poses, eyes and mouths, plus simple position slides. No squash-and-stretch, no bouncing idle loops, no camera shake.

---

## 5. Art style

- **Outlines:** pure black `#111111`, 7 px at 1080 width, round line caps and joins, uniform weight everywhere.
- **Fills:** flat solid colors only. No gradients, shading, texture, highlights or drop shadows.
- **Background:** flat `#FBF3E0`. No environments unless the script needs one; then a few flat props only.
- **Proportions:** head ≈ 40% of body height. Rectangle or bean torso, short stub arms and legs, mitten hands or no hands.
- **Faces:** dot eyes + line mouth by default. Emotion comes from swapping the eyes and mouth layers.

### Palette

| Use | Hex |
| --- | --- |
| Background | `#FBF3E0` |
| Outline / text | `#111111` |
| Skin (light) | `#F7C6A0` |
| Skin (medium) | `#C98B5E` |
| Skin (deep) | `#7A4A2E` |
| Host hoodie (teal) | `#2A9D8F` |
| Friend outfit (beige) | `#D9C3A0` |
| Brain pink | `#F29BC4` |
| Accent red (keywords, labels, circles) | `#D7263D` |
| Accent yellow (glow) | `#FFE066` |
| Good / green bar | `#2E8B57` |
| Bad / red bar | `#E03A3A` |
| Navy (pants, details) | `#23395B` |

### Typography

- Header: **Mali** (Google Font) Bold, 64–72 px, centered, top 8% of frame. One keyword per title in accent red.
- Parenthetical subtitle: Mali Regular, 32 px, accent red, directly under the header.
- Speech bubbles and labels: Mali Regular, 36–40 px, black, white rectangle with black 4 px outline.
- Fallback stack: `'Mali', 'Comic Neue', 'Trebuchet MS', sans-serif`.

---

## 6. Character kit (`/src/characters`)

Each character is a React component rendering SVG, with props:
`<Host pose="pointing" eyes="spiral" mouth="open" flip={false} />`

| Character | Role | Look |
| --- | --- | --- |
| Host | The ADHDer, main character | Teal hoodie, messy dark hair, one mismatched sock |
| Friend | Neurotypical contrast ("just use a planner") | Tidy hair, beige outfit, calm face |
| Brain | Explains "How it works", pops out of a head | Pink brain, dot eyes, stick limbs, small cape |
| Partner | Relationship topics (add when needed) | Warm red top, expressive eyebrows |
| Boss | Work topics (add when needed) | Grey suit, clipboard |

**Poses (Host and Friend):** `neutral, armsCrossed, pointing, handOnChin, handsOnHead, shrug, wave, holdPhone, slumped, celebrate, sitDesk, walk`
**Eyes:** `normal, spiral, hearts, closed, wide, teary, side, angry`
**Mouths:** `closed, open, wide, smile, frown, wobbly`

Rules:
- All characters share the same ground line (bottom 12% of frame) and the same scale.
- Keep a `CharacterSheet` composition that renders every pose × default face for review. Re-render it after any character change.
- Once the user approves the sheet, treat the character designs as locked.

---

## 7. Motion and effects library (`/src/fx`)

Use these exact timings so every video feels the same.

| Component | Behavior | Timing |
| --- | --- | --- |
| `PoseSwap` | Instant change of pose/eyes/mouth | 0 frames |
| `LipFlap` | Cycle closed→open→wide on stressed syllables (from `words.json`), not every frame | Each shape holds 3–4 frames |
| `PopIn` | Scale 80% → 105% → 100%, opacity 0 → 1 | 5 frames |
| `PopOut` | Scale 100% → 80%, opacity 1 → 0 | 4 frames |
| `SlideIn` | Character/prop enters from frame edge | 8–10 frames, ease-out |
| `ZoomTo` | Camera pushes into a region (e.g. into a head for "How it works") | 15–20 frames, ease-in-out, max 2.5× |
| `GreyOut` | De-emphasize: 40% opacity + full desaturate | 6-frame fade |
| `Glow` | Yellow `#FFE066` blurred halo behind object, gentle pulse | Pulse 30-frame cycle |
| `GhostTwin` | Duplicate of character with red or blue color overlay at 60%, offset 30–60 px | PopIn timing |
| `DashedLabel` | Red dashed box around object + arrow + label text above | Box draws in over 8 frames |
| `ThoughtBubble` | Cloud bubble with icon or "?" above head | PopIn |
| `SpeechBubble` | Rectangle bubble with tail; text appears whole, not typed | PopIn |
| `Particles` | Hearts / sparkles / sweat drops drifting up | 20–30 frames, 3–6 particles |
| `Stamp` | Big word slams down (scale 150% → 100%) | 4 frames + 2-frame hold |
| `BarChart` | Flat bars grow from the ground | 10 frames, ease-out |
| `MathLines` | Equation lines appear one per beat, left-aligned | PopIn per line |
| `RedCircle` | Hand-drawn red circle strokes on over the end-card recording | 12 frames |

### ADHD visual metaphors (preferred devices)

| Concept | Device |
| --- | --- |
| Time blindness | Floating clock that melts or skips hours |
| Task paralysis | Brick wall labeled "shame" in front of a tiny task; a door cuts in for the solution |
| Dopamine | Fuel tank gauge on the Brain, "E" to "F" |
| Interest vs importance | Two flat bars: tall "Importance", short "Interest" |
| Distraction | Phone with glowing Glow + pulling motion lines |
| Hyperfocus | Everything except one object GreyOut; that object Glow |
| Energy | Battery meter over head, percentage drops on each beat |
| Inner conflict | GhostTwin pair (red = impulse, blue = intention) |
| Forgetting | Thoughts falling out of a leaky bowl |
| Funnel / filtering | Stacked labeled bowls with items dropping between them |
| Rejection sensitivity | Tiny speech bubble grows into a giant boulder |

---

## 8. End card

1. Full-screen book cover (`book-cover.png`) on the cream background, slight PopIn, hold 2–3 s.
2. Hard cut to `profile-recording.mp4`, full frame, with `RedCircle` drawn around the pinned post.
3. If assets are missing, render a placeholder card and tell the user.

---

## 9. `beats.json` schema

```json
{
  "fps": 30,
  "durationInFrames": 1200,
  "sections": [
    { "start": 0, "header": "Why You {Can't Start} Tasks", "subtitle": "(Task paralysis)" }
  ],
  "beats": [
    {
      "frame": 0,
      "word": "Why",
      "characters": [
        { "id": "host", "x": 540, "pose": "slumped", "eyes": "spiral", "mouth": "open" }
      ],
      "props": [{ "id": "laptop", "x": 760, "fx": "PopIn" }],
      "fx": [{ "type": "Glow", "target": "laptop" }],
      "camera": null,
      "cut": false
    }
  ]
}
```

`{curly braces}` in a header mark the colored keyword. Keep this file human-editable: the user may adjust timings by hand and re-render.

---

## 10. Quality checklist (run before every final render)

- [ ] No frame holds unchanged for more than 2 s.
- [ ] Beats land on their words (spot-check 5 beats against `words.json`).
- [ ] No more than 4 hard cuts.
- [ ] Header present for every section except the CTA; one red keyword in the title.
- [ ] All outlines 7 px black; no gradients or shadows anywhere.
- [ ] Characters match the approved sheet.
- [ ] Text never overlaps faces; nothing important in the bottom 15% (platform UI covers it).
- [ ] Total length ≤ 40 s; audio ends cleanly.
- [ ] Key stills compared with reference frames and matched in feel.

---

## 11. Content rules

- Describe common ADHD experiences; never tell viewers they have ADHD or diagnose them.
- Keep claims accurate. Popular framings (e.g. "interest-based nervous system") are presented as explanations, not formal diagnostic terms.
- No mockery of neurodivergent people; the host is the relatable hero, never the punchline.

---

## 12. Reference videos

`/reference` holds two MP4s from the channel whose format we follow. Use them to study pacing, motion and composition:

```bash
ffmpeg -i reference/<file>.mp4 -vf "fps=1,scale=180:-1,tile=8x5" reference/sheet_%02d.png
ffmpeg -ss <t> -t 2 -i reference/<file>.mp4 -vf "fps=8,scale=150:-1,tile=8x2" -frames:v 1 reference/motion.png
```

Observed in the references: 5–9 hard cuts across 1:40–2:38, continuous narration with no silent gaps, pose swaps roughly every second, header text driving section changes, and an end sequence of book cover → profile screen recording with a hand-drawn red circle.
