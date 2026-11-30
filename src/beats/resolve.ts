/** Pure timeline resolution for beats.json: "what is the state of X at frame f?" */
import { Easing, interpolate } from "remotion";
import { SOFT_EXIT, T } from "../fx/motion";
import type { Beat, Camera, CharState, Entrance, FxSpec, PropState, Section } from "./types";

type Entity = { id: string; enter?: Entrance; exit?: Entrance; x?: number; slide?: boolean; slideFrames?: number };

export type Resolved<S> = {
  state: S;
  enterAt: number;
  enterKind?: Entrance;
  exitAt?: number;
  exitKind?: Entrance;
  /** x, accounting for a `slide` move in progress. */
  x?: number;
};

const exitDur = (k?: Entrance) => (k === "pop" ? T.popOut : k === "left" || k === "right" || k === "top" || k === "bottom" ? T.slide : SOFT_EXIT);

/** All ids in order of first appearance. */
export const idsOf = (beats: Beat[], key: "characters" | "props") => {
  const seen: string[] = [];
  for (const b of beats) for (const e of (b[key] ?? []) as Entity[]) if (!seen.includes(e.id)) seen.push(e.id);
  return seen;
};

/** x at frame f given an in-progress slide toward `to` (so a new slide starts from where the old one is). */
const currentX = (to: number, slide: { from: number; at: number; len: number } | null, f: number) =>
  slide
    ? interpolate(f, [slide.at, slide.at + slide.len], [slide.from, to], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: slide.len > T.slide ? Easing.inOut(Easing.cubic) : Easing.out(Easing.cubic),
      })
    : to;

export function resolveEntity<S extends Entity>(beats: Beat[], key: "characters" | "props", id: string, f: number): Resolved<S> | null {
  let state = {} as S;
  let present = false;
  let ever = false;
  let enterAt = 0;
  let enterKind: Entrance | undefined;
  let exitAt: number | undefined;
  let exitKind: Entrance | undefined;
  let slide: { from: number; at: number; len: number } | null = null;

  for (const b of beats) {
    if (b.frame > f) break;
    for (const e of (b[key] ?? []) as S[]) {
      if (e.id !== id) continue;
      if (!present) {
        present = true;
        ever = true;
        enterAt = b.frame;
        enterKind = e.enter;
        exitAt = undefined;
        exitKind = undefined;
      }
      if (e.x !== undefined) slide = e.slide && state.x !== undefined ? { from: currentX(state.x, slide, b.frame), at: b.frame, len: e.slideFrames ?? T.slide } : null;
      const { enter: _a, exit, slide: _s, slideFrames: _l, ...rest } = e;
      state = { ...state, ...rest };
      if (exit) {
        exitAt = b.frame;
        exitKind = exit;
        present = false;
      }
    }
  }
  if (!ever) return null;
  if (exitAt !== undefined && !present && f >= exitAt + exitDur(exitKind)) return null;

  const x = state.x !== undefined ? currentX(state.x, slide, f) : undefined;
  return { state, enterAt, enterKind, exitAt: present ? undefined : exitAt, exitKind, x };
}

export const resolveChar = (beats: Beat[], id: string, f: number) => resolveEntity<CharState>(beats, "characters", id, f);
export const resolveProp = (beats: Beat[], id: string, f: number) => resolveEntity<PropState>(beats, "props", id, f);

/** Speaker at frame f (folds the `speaker` field). */
export const speakerAt = (beats: Beat[], f: number) => {
  let s: string | null = null;
  for (const b of beats) {
    if (b.frame > f) break;
    if (b.speaker !== undefined) s = b.speaker;
  }
  return s;
};

export type ActiveFx = { spec: FxSpec; at: number; until: number };

/** Every fx with its start and end frame (default end: next section start, or video end). */
export const allFx = (beats: Beat[], sections: Section[], duration: number): ActiveFx[] => {
  const starts = sections.map((s) => s.start).sort((a, b) => a - b);
  const out: ActiveFx[] = [];
  for (const b of beats)
    for (const spec of b.fx ?? []) {
      const next = starts.find((s) => s > b.frame) ?? duration;
      out.push({ spec, at: b.frame, until: spec.until ?? next });
    }
  return out;
};

// ---------------------------------------------------------------- camera

type Cam = { s: number; tx: number; ty: number };
const ID: Cam = { s: 1, tx: 0, ty: 0 };

const target = (c: Camera): Cam => {
  if (c === "reset" || "reset" in c) return ID;
  const s = Math.min(c.scale, 2.5);
  const to = c.to ?? { x: 540, y: 960 };
  return { s, tx: to.x - c.focus.x * s, ty: to.y - c.focus.y * s };
};

export const cameraAt = (beats: Beat[], f: number): Cam => {
  let from = ID;
  let to = ID;
  let start = -Infinity;
  let len: number = T.zoom;
  const at = (t: number): Cam => {
    const p = len <= 1 ? 1 : interpolate(t - start, [0, len], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    return { s: from.s + (to.s - from.s) * p, tx: from.tx + (to.tx - from.tx) * p, ty: from.ty + (to.ty - from.ty) * p };
  };
  for (const b of beats) {
    if (b.frame > f) break;
    if (!b.camera) continue;
    const now = at(b.frame);
    from = now;
    to = target(b.camera);
    start = b.frame;
    len = b.camera !== "reset" && "frames" in b.camera && b.camera.frames ? b.camera.frames : T.zoom;
  }
  return start === -Infinity ? ID : at(f);
};
