/**
 * LipFlap — mouth shapes driven by the voiceover. Two sources:
 *
 *  1. words.json (preferred, from Whisper): each word is split into estimated syllables;
 *     a syllable onset opens the mouth (stressed → "wide", others → "open"), then it closes.
 *  2. The audio file itself (fallback, before a transcript exists): loudness → closed/open/wide.
 *
 * Either way the shape is evaluated on a 4-frame grid, so every shape holds ≥ 4 frames
 * (puppet feel, CLAUDE.md §7) instead of jittering every frame.
 */
import React from "react";
import { useAudioData } from "@remotion/media-utils";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { Mouth } from "../characters";

export type Word = { word: string; start: number; end: number };

const HOLD = 4;

/** Rough English syllable count (vowel groups, silent final e). Good enough for flap timing. */
export const syllables = (w: string) => {
  const s = w.toLowerCase().replace(/[^a-z]/g, "");
  if (!s) return 1;
  const groups = s.replace(/e$/, "").match(/[aeiouy]+/g);
  return Math.max(1, groups ? groups.length : 1);
};

/** Mouth for `frame` from word timings. `rest` is used between words. */
export const mouthFromWords = (words: Word[], frame: number, fps: number, rest: Mouth = "closed"): Mouth => {
  const f = Math.floor(frame / HOLD) * HOLD; // quantise → holds of 4 frames
  const t = f / fps;
  const w = words.find((x) => t >= x.start && t < x.end);
  if (!w) return rest;
  const n = syllables(w.word);
  const dur = (w.end - w.start) * fps;
  const slot = dur / n;
  const into = f - w.start * fps;
  const i = Math.min(n - 1, Math.floor(into / slot));
  const inSlot = into - i * slot;
  // Open for the first part of each syllable; close for the tail if the syllable is long enough.
  if (inSlot >= HOLD * 1.5 && slot >= HOLD * 2.5) return "closed";
  const stressed = i === 0 && (w.word.replace(/[^a-z]/gi, "").length > 3 || /[!?]/.test(w.word));
  return stressed ? "wide" : "open";
};

/** Hook: mouth from words.json, active only inside the given frame ranges (when this character speaks). */
export const useLipFlap = (words: Word[], opts: { active?: [number, number][]; rest?: Mouth; offset?: number } = {}): Mouth => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rest = opts.rest ?? "closed";
  if (opts.active && !opts.active.some(([a, b]) => frame >= a && frame < b)) return rest;
  return mouthFromWords(words, frame + (opts.offset ?? 0), fps, rest);
};

/** Hook: mouth from the audio loudness (fallback when there is no words.json yet). */
export const useLipFlapAudio = (
  src: string,
  opts: { active?: [number, number][]; rest?: Mouth; openAt?: number; wideAt?: number } = {},
): Mouth => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audio = useAudioData(src);
  const rest = opts.rest ?? "closed";
  if (!audio) return rest;
  if (opts.active && !opts.active.some(([a, b]) => frame >= a && frame < b)) return rest;
  const f = Math.floor(frame / HOLD) * HOLD;
  const data = audio.channelWaveforms[0];
  const sr = audio.sampleRate;
  const a = Math.floor((f / fps) * sr);
  const b = Math.min(data.length, Math.floor(((f + HOLD) / fps) * sr));
  let sum = 0;
  for (let i = a; i < b; i++) sum += data[i] * data[i];
  const rms = b > a ? Math.sqrt(sum / (b - a)) : 0;
  if (rms >= (opts.wideAt ?? 0.14)) return "wide";
  if (rms >= (opts.openAt ?? 0.04)) return "open";
  return rest;
};

/** Render-prop component: <LipFlap words={words}>{(m) => <Host mouth={m} />}</LipFlap> */
export const LipFlap: React.FC<{
  words: Word[];
  active?: [number, number][];
  rest?: Mouth;
  children: (mouth: Mouth) => React.ReactNode;
}> = ({ words, active, rest, children }) => <>{children(useLipFlap(words, { active, rest }))}</>;
