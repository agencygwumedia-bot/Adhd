/** Props for the "dolphining" video: burnt toast, smoke alarm, batteries, flashlight, tent, dolphin. */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, STROKE } from "../theme";
import type { PropProps } from "./registry";

const ink = { stroke: C.ink, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Svg: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {children}
  </svg>
);

/** Slice of toast. variant "burnt" = dark slice with smoke wisps that drift up. */
const Toast: React.FC<PropProps> = ({ variant, at }) => {
  const f = useCurrentFrame() - at;
  const burnt = variant === "burnt";
  return (
    <Svg w={240} h={260}>
      <path d="M 40 70 C 10 70 6 20 60 16 C 100 6 140 6 180 16 C 234 22 230 70 200 70 L 204 230 Q 204 244 190 244 L 50 244 Q 36 244 36 230 Z" fill={burnt ? "#3B2A20" : C.skinMedium} {...ink} />
      <path d="M 64 96 L 176 96 L 176 214 L 64 214 Z" fill={burnt ? "#5A4232" : "#F1D9A0"} stroke="none" />
      {burnt
        ? [0, 1, 2].map((i) => {
            const k = ((f + i * 10) % 30) / 30;
            return (
              <path
                key={i}
                d={`M ${80 + i * 40} ${-6 - k * 50} q 14 -16 0 -32 q -14 -16 0 -32`}
                fill="none"
                {...ink}
                strokeWidth={6}
                opacity={interpolate(k, [0, 0.2, 1], [0, 0.9, 0], clamp)}
              />
            );
          })
        : null}
    </Svg>
  );
};

/** Smoke alarm: round white disc on the ceiling, red light blinks. */
const Alarm: React.FC<PropProps> = ({ at }) => {
  const f = useCurrentFrame() - at;
  const on = Math.floor(f / 6) % 2 === 0;
  return (
    <Svg w={240} h={240}>
      <circle cx={120} cy={120} r={104} fill={C.white} {...ink} />
      <circle cx={120} cy={120} r={62} fill="none" {...ink} strokeWidth={5} />
      <circle cx={120} cy={120} r={22} fill={C.beige} {...ink} />
      <circle cx={186} cy={52} r={13} fill={on ? C.badRed : C.white} {...ink} strokeWidth={5} />
    </Svg>
  );
};

/** Two AA batteries lying side by side. */
const Batteries: React.FC<PropProps> = () => (
  <Svg w={260} h={240}>
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${i * 120 + 10} 0)`}>
        <rect x={34} y={6} width={52} height={22} rx={5} fill={C.beige} {...ink} />
        <rect x={10} y={26} width={100} height={204} rx={14} fill={C.green} {...ink} />
        <rect x={10} y={26} width={100} height={64} rx={14} fill={C.yellow} {...ink} />
        <text x={60} y={170} textAnchor="middle" dominantBaseline="central" fontFamily="sans-serif" fontWeight={800} fontSize={54} fill={C.white} stroke={C.ink} strokeWidth={4}>
          +
        </text>
      </g>
    ))}
  </Svg>
);

/** Flashlight pointing up-right, beam optional (variant "on"). */
const Flashlight: React.FC<PropProps> = ({ variant }) => (
  <Svg w={300} h={300}>
    {variant === "on" ? <path d="M 190 80 L 290 -10 L 300 120 Z" fill={C.yellow} opacity={0.8} {...ink} strokeWidth={5} /> : null}
    <g transform="rotate(-40 150 170)">
      <rect x={40} y={140} width={150} height={60} rx={10} fill={C.navy} {...ink} />
      <path d="M 190 124 L 260 106 L 260 234 L 190 216 Z" fill={C.red} {...ink} />
      <rect x={90} y={150} width={36} height={18} rx={6} fill={C.yellow} {...ink} strokeWidth={5} />
    </g>
  </Svg>
);

/** Camping tent with a flag. */
const Tent: React.FC<PropProps> = () => (
  <Svg w={380} h={300}>
    <path d="M 190 16 L 370 280 L 10 280 Z" fill={C.red} {...ink} />
    <path d="M 190 16 L 250 280 L 130 280 Z" fill={C.yellow} {...ink} />
    <path d="M 190 16 L 190 -30 L 236 -14 L 190 2" fill={C.green} {...ink} />
    <line x1={10} y1={280} x2={370} y2={280} {...ink} />
  </Svg>
);

/** Dolphin. variant "left" faces left. Arcs up and over from `at` when variant includes "jump". */
const Dolphin: React.FC<PropProps> = ({ variant = "", at }) => {
  const f = useCurrentFrame() - at;
  const jump = variant.includes("jump");
  const t = interpolate(f, [0, 22], [0, 1], clamp);
  const rot = jump ? interpolate(t, [0, 0.5, 1], [-50, 0, 40], clamp) : 0;
  return (
    <Svg w={380} h={220}>
      <g transform={`rotate(${rot} 190 110)`}>
        <path d="M 4 118 C 30 110 56 106 72 96 C 92 40 160 20 230 40 C 290 56 320 90 372 70 C 360 100 360 130 376 160 C 320 150 290 160 250 176 C 170 206 60 190 42 136 C 28 130 14 126 4 118 Z" fill="#7FB3D5" {...ink} />
        <path d="M 120 36 C 130 -10 170 -16 190 -6 C 166 6 166 26 170 38 Z" fill="#7FB3D5" {...ink} />
        <path d="M 50 136 C 120 170 220 160 250 130" fill="none" {...ink} strokeWidth={5} />
        <circle cx={104} cy={94} r={9} fill={C.ink} />
      </g>
    </Svg>
  );
};

export const DOLPHIN_PROPS = { toast: Toast, alarm: Alarm, batteries: Batteries, flashlight: Flashlight, tent: Tent, dolphin: Dolphin };
export const DOLPHIN_SIZES: Record<string, [number, number]> = {
  toast: [240, 260],
  alarm: [240, 240],
  batteries: [260, 240],
  flashlight: [300, 300],
  tent: [380, 300],
  dolphin: [380, 220],
};
