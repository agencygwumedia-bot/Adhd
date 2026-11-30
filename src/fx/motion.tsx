/**
 * Motion primitives. Timings are fixed by CLAUDE.md §7 so every video feels the same.
 * All take `at` = the frame the effect starts (absolute, in the current Sequence).
 *
 * These wrap their children in an inline-block, so position things with <Place>
 * (src/stage/Place.tsx) on the outside and stack fx on the inside:
 *   <Place x={300}><SlideIn at={10} from="left"><PopIn at={40}>…</PopIn></SlideIn></Place>
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const T = {
  popIn: 5,
  popOut: 4,
  slide: 9,
  zoom: 18,
  greyOut: 6,
  glowCycle: 30,
} as const;

// ---------------------------------------------------------------- pure helpers (reusable in custom fx)

/** 80% → 105% → 100%, opacity 0 → 1, over 5 frames. */
export const popInAt = (frame: number, at: number) => {
  const t = frame - at;
  return {
    scale: interpolate(t, [0, 3, T.popIn], [0.8, 1.05, 1], clamp),
    opacity: interpolate(t, [0, 3], [0, 1], clamp),
  };
};

/** 100% → 80%, opacity 1 → 0, over 4 frames. */
export const popOutAt = (frame: number, at: number) => {
  const t = frame - at;
  return {
    scale: interpolate(t, [0, T.popOut], [1, 0.8], clamp),
    opacity: interpolate(t, [0, T.popOut], [1, 0], clamp),
  };
};

const box: React.CSSProperties = { display: "inline-block", position: "relative" };

// ---------------------------------------------------------------- PopIn / PopOut

export const PopIn: React.FC<{
  at: number;
  /** Optional: also PopOut at this frame. */
  outAt?: number;
  origin?: string;
  children: React.ReactNode;
}> = ({ at, outAt, origin = "50% 50%", children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  if (outAt !== undefined && f >= outAt + T.popOut) return null;
  const a = popInAt(f, at);
  const b = outAt !== undefined ? popOutAt(f, outAt) : { scale: 1, opacity: 1 };
  return (
    <div style={{ ...box, transform: `scale(${a.scale * b.scale})`, opacity: a.opacity * b.opacity, transformOrigin: origin }}>
      {children}
    </div>
  );
};

export const PopOut: React.FC<{ at: number; origin?: string; children: React.ReactNode }> = ({ at, origin = "50% 50%", children }) => {
  const f = useCurrentFrame();
  if (f >= at + T.popOut) return null;
  const b = popOutAt(f, at);
  return <div style={{ ...box, transform: `scale(${b.scale})`, opacity: b.opacity, transformOrigin: origin }}>{children}</div>;
};

// ---------------------------------------------------------------- SlideIn

type Edge = "left" | "right" | "top" | "bottom";

export const SlideIn: React.FC<{
  at: number;
  from: Edge;
  /** How far off-position it starts (px). Default clears the 1080 frame. */
  distance?: number;
  duration?: number;
  /** Optional slide back out the same edge at this frame. */
  outAt?: number;
  children: React.ReactNode;
}> = ({ at, from, distance = 1100, duration = T.slide, outAt, children }) => {
  const f = useCurrentFrame();
  const inP = interpolate(f - at, [0, duration], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const outP = outAt === undefined ? 0 : interpolate(f - outAt, [0, duration], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const off = distance * (1 - inP + outP);
  const [dx, dy] = { left: [-off, 0], right: [off, 0], top: [0, -off], bottom: [0, off] }[from];
  if (f < at) return <div style={{ ...box, visibility: "hidden" }}>{children}</div>;
  return <div style={{ ...box, transform: `translate(${dx}px, ${dy}px)` }}>{children}</div>;
};

// ---------------------------------------------------------------- GreyOut

/** De-emphasise: 40% opacity + full desaturate over 6 frames. Optional `until` fades back. */
export const GreyOut: React.FC<{ at: number; until?: number; children: React.ReactNode }> = ({ at, until, children }) => {
  const f = useCurrentFrame();
  let p = interpolate(f - at, [0, T.greyOut], [0, 1], clamp);
  if (until !== undefined) p *= 1 - interpolate(f - until, [0, T.greyOut], [0, 1], clamp);
  return <div style={{ ...box, opacity: 1 - 0.6 * p, filter: `grayscale(${p})` }}>{children}</div>;
};

// ---------------------------------------------------------------- Glow

/** Yellow blurred halo behind the child, gentle 30-frame pulse. Fades in over 6 frames from `at`. */
export const Glow: React.FC<{ at?: number; until?: number; spread?: number; children: React.ReactNode }> = ({
  at = 0,
  until,
  spread = 1.35,
  children,
}) => {
  const f = useCurrentFrame();
  let o = interpolate(f - at, [0, 6], [0, 1], clamp);
  if (until !== undefined) o *= 1 - interpolate(f - until, [0, 6], [0, 1], clamp);
  const pulse = 1 + 0.07 * Math.sin(((f - at) / T.glowCycle) * Math.PI * 2);
  return (
    <div style={box}>
      {o > 0 ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: `${spread * 100}%`,
            height: `${spread * 100}%`,
            transform: `translate(-50%, -50%) scale(${pulse})`,
            borderRadius: "50%",
            background: C.yellow,
            filter: "blur(26px)",
            opacity: 0.95 * o,
          }}
        />
      ) : null}
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
};

// ---------------------------------------------------------------- ZoomTo

/**
 * Camera push into a region. Wrap the whole stage in it (not the header).
 * `focus` is in frame pixels; it travels to `to` (default frame centre) while scaling.
 */
export const ZoomTo: React.FC<{
  at: number;
  focus: { x: number; y: number };
  scale?: number;
  to?: { x: number; y: number };
  duration?: number;
  /** Zoom back out to 1× starting at this frame. */
  outAt?: number;
  children: React.ReactNode;
}> = ({ at, focus, scale = 2, to = { x: 540, y: 960 }, duration = T.zoom, outAt, children }) => {
  const f = useCurrentFrame();
  const ease = Easing.inOut(Easing.cubic);
  let p = interpolate(f - at, [0, duration], [0, 1], { ...clamp, easing: ease });
  if (outAt !== undefined) p *= 1 - interpolate(f - outAt, [0, duration], [0, 1], { ...clamp, easing: ease });
  const s = 1 + (Math.min(scale, 2.5) - 1) * p;
  const px = focus.x + (to.x - focus.x) * p;
  const py = focus.y + (to.y - focus.y) * p;
  const tx = px - focus.x * s;
  const ty = py - focus.y * s;
  return <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s})` }}>{children}</AbsoluteFill>;
};

// ---------------------------------------------------------------- PoseSwap

/**
 * PoseSwap: stepped value, 0 in-between frames. Keys are [frame, value] pairs.
 *   const pose = usePoseSwap<Pose>([[0, "neutral"], [30, "pointing"]]);
 */
export const stepAt = <V,>(frame: number, keys: [number, V][]): V => {
  let v = keys[0][1];
  for (const [k, val] of keys) if (frame >= k) v = val;
  return v;
};
export const usePoseSwap = <V,>(keys: [number, V][]): V => stepAt(useCurrentFrame(), keys);

// ---------------------------------------------------------------- SlideOut

/** Leaves through a frame edge over 9 frames (ease-in). Hidden afterwards. */
export const SlideOut: React.FC<{ at: number; to: "left" | "right" | "top" | "bottom"; distance?: number; children: React.ReactNode }> = ({
  at,
  to,
  distance = 1100,
  children,
}) => {
  const f = useCurrentFrame();
  if (f >= at + T.slide) return null;
  const p = interpolate(f - at, [0, T.slide], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const off = distance * p;
  const [dx, dy] = { left: [-off, 0], right: [off, 0], top: [0, -off], bottom: [0, off] }[to];
  return <div style={{ ...box, transform: `translate(${dx}px, ${dy}px)` }}>{children}</div>;
};

// ---------------------------------------------------------------- Soft entrances / exits (hand-edited feel)

/**
 * Organic entrances driven by a spring instead of fixed keyframes, so props settle like an editor
 * keyframed them by hand: "float" rises 70px and fades in, "drop" falls in from above and settles,
 * "grow" scales up from 0 with a little overshoot, "fade" is a plain 8-frame fade.
 */
export type SoftKind = "float" | "drop" | "grow" | "fade";
export const SOFT_EXIT = 10;

export const SoftIn: React.FC<{ at: number; kind: SoftKind; children: React.ReactNode }> = ({ at, kind, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const t = f - at;
  const sp = spring({ frame: t, fps, config: kind === "drop" ? { damping: 11, stiffness: 140 } : { damping: 15, stiffness: 120 } });
  const fade = interpolate(t, [0, kind === "fade" ? 8 : 5], [0, 1], clamp);
  let tf = "";
  if (kind === "float") tf = `translateY(${(1 - sp) * 70}px)`;
  if (kind === "drop") tf = `translateY(${(1 - sp) * -320}px)`;
  if (kind === "grow") tf = `scale(${sp})`;
  return <div style={{ ...box, transform: tf, opacity: fade }}>{children}</div>;
};

/** "fade" drifts up 30px while fading; "sink" drops 60px while fading. 10 frames, ease-in. */
export const SoftOut: React.FC<{ at: number; kind: "fade" | "sink"; children: React.ReactNode }> = ({ at, kind, children }) => {
  const f = useCurrentFrame();
  if (f >= at + SOFT_EXIT) return null;
  const p = interpolate(f - at, [0, SOFT_EXIT], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const dy = kind === "fade" ? -30 * p : 60 * p;
  return <div style={{ ...box, transform: `translateY(${dy}px)`, opacity: 1 - p }}>{children}</div>;
};
