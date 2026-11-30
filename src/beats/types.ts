/**
 * beats.json schema (CLAUDE.md §9, extended). Hand-editable: every frame number is absolute
 * (30 fps), and every beat only lists what CHANGES at that frame.
 *
 * Merge rules
 * - characters / props: merged by `id` onto their previous state. A field you omit keeps its old value.
 * - A character/prop appears the first time it is listed (instantly, or with `enter`),
 *   and stays until a beat gives it `exit`.
 * - fx: one-shot overlays/wrappers that start at the beat frame and end at `until`
 *   (default: the next section start).
 * - speaker: who lip-flaps from this beat on (null = nobody).
 * - camera: push in ({ focus, scale }) or "reset". Moves take 18 frames, ease-in-out.
 */
import type { Eyes, Mouth, Pose } from "../characters";
import type { EndCardResolved, EndCardSpec } from "../endcard/EndCard";
import type { Word } from "../fx/LipFlap";

export type CharId = "host" | "friend" | "brain" | "boss" | "partner";
export type Edge = "left" | "right" | "top" | "bottom";
/** pop / edge slides follow CLAUDE.md §7; float / drop / grow / fade are spring-eased soft entrances; fade / sink are soft exits. */
export type Entrance = Edge | "pop" | "float" | "drop" | "grow" | "fade" | "sink";

export type CharState = {
  id: CharId;
  x?: number;
  /** Ground line override (where the soles sit). Default: shared ground line. */
  y?: number;
  pose?: Pose;
  eyes?: Eyes;
  mouth?: Mouth;
  flip?: boolean;
  /** Slide from the previous x to the new x over 9 frames instead of snapping. */
  slide?: boolean;
  /** Length of that slide in frames (default 9). Longer = a gentle walk across the stage. */
  slideFrames?: number;
  enter?: Entrance;
  exit?: Entrance;
};

export type PropState = {
  /** Instance id (referenced by fx targets). */
  id: string;
  /** Prop kind from src/props/registry.tsx. Defaults to the id. */
  type?: string;
  /** Centre, in frame px. */
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  /** Free text some props display (sticky note, label, clock time…). */
  text?: string;
  /** Prop-specific variant, e.g. "melting" for the clock. */
  variant?: string;
  enter?: Entrance;
  exit?: Entrance;
  /** "back" draws the prop behind the characters (spotlights, furniture). Default: in front. */
  layer?: "back" | "front";
};

type Until = { until?: number };
export type FxSpec =
  | ({ type: "Glow"; target: string } & Until)
  | ({ type: "GreyOut"; target: string } & Until)
  | ({ type: "GhostTwin"; target: CharId; color: "red" | "blue"; dx?: number; dy?: number } & Until)
  | ({
      type: "DashedLabel";
      label: string;
      /** A char/prop id (box auto-fits; chars get their head unless part = "body") or an explicit box. */
      target?: string;
      part?: "head" | "body";
      box?: { x: number; y: number; w: number; h: number };
      labelAt?: { x: number; y: number };
    } & Until)
  | ({ type: "ThoughtBubble"; target: CharId; text?: string; side?: "left" | "right" } & Until)
  | ({ type: "SpeechBubble"; target: CharId; text: string; side?: "left" | "right" } & Until)
  | ({ type: "Stamp"; text: string; x?: number; y?: number; color?: string; size?: number } & Until)
  | ({ type: "Particles"; kind: "hearts" | "sparkles" | "sweat"; target: string } & Until);

/**
 * Camera move to a framing. `frames` = move length (default 18; use 6–8 for a punch-in, 60+ for a slow push).
 * "reset" eases back to the full frame.
 */
export type Camera =
  | { focus: { x: number; y: number }; scale: number; to?: { x: number; y: number }; frames?: number }
  | "reset"
  | { reset: true; frames?: number };

export type Beat = {
  frame: number;
  /** The word this beat lands on (documentation only; check against words.json). */
  word?: string;
  /** What's happening, for humans. */
  note?: string;
  speaker?: CharId | null;
  characters?: CharState[];
  props?: PropState[];
  fx?: FxSpec[];
  camera?: Camera | null;
  /** Marks a deliberate hard cut (counted by the checklist). */
  cut?: boolean;
};

export type Section = { start: number; header?: string; subtitle?: string };

export type BeatsFile = {
  fps: number;
  durationInFrames: number;
  /** Audio file inside videos/<slug>/ (default voiceover.mp3). */
  audio?: string;
  /**
   * End card appended after the story (durationInFrames): book cover, then profile recording
   * with a RedCircle. Omit to end on the story. Total length = durationInFrames + cover + recording.
   */
  endCard?: EndCardSpec;
  /** Header swap: 0 = instant (default), 4 = short crossfade. */
  headerCrossfade?: 0 | 4;
  sections: Section[];
  beats: Beat[];
};

export type VideoData = { beats: BeatsFile; words: Word[]; endCard?: EndCardResolved };
