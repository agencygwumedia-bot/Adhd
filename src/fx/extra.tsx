/** Stamp and Particles (CLAUDE.md §7). Frame-space overlays like those in overlays.tsx. */
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { MALI } from "../font";
import { C, STROKE } from "../theme";
import { popOutAt, T } from "./motion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Big word slams down: 150% → 100% over 4 frames, then holds. Red fill, black outline. */
export const Stamp: React.FC<{ at: number; outAt?: number; text: string; x?: number; y?: number; color?: string; size?: number; rotate?: number }> = ({
  at,
  outAt,
  text,
  x = 540,
  y = 960,
  color = C.red,
  size = 150,
  rotate = -6,
}) => {
  const f = useCurrentFrame();
  if (f < at || (outAt !== undefined && f >= outAt + T.popOut)) return null;
  const s = interpolate(f - at, [0, 4], [1.5, 1], clamp);
  const o = interpolate(f - at, [0, 2], [0, 1], clamp) * (outAt !== undefined ? popOutAt(f, outAt).opacity : 1);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
        <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={MALI}
            fontWeight={700}
            fontSize={size}
            fill={color}
            stroke={C.ink}
            strokeWidth={STROKE * 2}
            strokeLinejoin="round"
            paintOrder="stroke"
          >
            {text}
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const heart = "M 0 10 C -16 -1 -10 -14 0 -6 C 10 -14 16 -1 0 10 Z";
const sparkle = "M 0 -16 L 4 -4 L 16 0 L 4 4 L 0 16 L -4 4 L -16 0 L -4 -4 Z";
const drop = "M 0 -14 Q 11 2 0 10 Q -11 2 0 -14 Z";

/** 3–6 hearts / sparkles / sweat drops drifting up from around (x, y) over 26 frames. Repeats every 30 frames until `outAt`. */
export const Particles: React.FC<{ at: number; outAt?: number; kind: "hearts" | "sparkles" | "sweat"; x: number; y: number; count?: number; seed?: string }> = ({
  at,
  outAt,
  kind,
  x,
  y,
  count = 5,
  seed = "p",
}) => {
  const f = useCurrentFrame();
  if (f < at || (outAt !== undefined && f >= outAt)) return null;
  const cycle = Math.floor((f - at) / 30);
  const t = (f - at) % 30;
  const fill = kind === "hearts" ? C.red : kind === "sparkles" ? C.yellow : C.tear;
  const d = kind === "hearts" ? heart : kind === "sparkles" ? sparkle : drop;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
        {Array.from({ length: count }).map((_, i) => {
          const r = (k: string) => random(`${seed}-${cycle}-${i}-${k}`);
          const delay = Math.floor(r("d") * 6);
          const p = interpolate(t - delay, [0, 24], [0, 1], clamp);
          if (t < delay) return null;
          const px = x + (r("x") - 0.5) * 220 + Math.sin(p * 6 + i) * 10;
          const py = y - p * (120 + r("h") * 80);
          const o = interpolate(p, [0, 0.15, 0.75, 1], [0, 1, 1, 0]);
          const s = 1.4 + r("s") * 0.8;
          return (
            <path
              key={i}
              d={d}
              transform={`translate(${px} ${py}) scale(${s})`}
              fill={fill}
              stroke={C.ink}
              strokeWidth={STROKE / s}
              strokeLinejoin="round"
              opacity={o}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
