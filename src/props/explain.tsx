/** Props for the "explaining ourselves" video: trophy, bullseye, route, magnifier, megaphone. */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { MALI } from "../font";
import { C, STROKE } from "../theme";
import type { PropProps } from "./registry";

const ink = { stroke: C.ink, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Svg: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {children}
  </svg>
);
const T: React.FC<{ x: number; y: number; size?: number; color?: string; children: React.ReactNode }> = ({ x, y, size = 36, color = C.ink, children }) => (
  <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily={MALI} fontWeight={700} fontSize={size} fill={color}>
    {children}
  </text>
);

/** Gold trophy. text = word on the plaque (default "RIGHT"). */
const Trophy: React.FC<PropProps> = ({ text = "RIGHT" }) => (
  <Svg w={280} h={330}>
    <path d="M 70 40 Q 6 40 14 100 Q 22 150 84 160" fill="none" {...ink} strokeWidth={12} />
    <path d="M 210 40 Q 274 40 266 100 Q 258 150 196 160" fill="none" {...ink} strokeWidth={12} />
    <path d="M 60 20 L 220 20 L 210 120 Q 200 190 140 196 Q 80 190 70 120 Z" fill={C.yellow} {...ink} />
    <rect x={124} y={196} width={32} height={50} fill={C.yellow} {...ink} />
    <rect x={60} y={246} width={160} height={72} rx={10} fill={C.navy} {...ink} />
    <T x={140} y={282} size={34} color={C.white}>
      {text}
    </T>
  </Svg>
);

/** Bullseye target; an arrow flies in and sticks in the centre over 6 frames. text = label under it. */
const Target: React.FC<PropProps> = ({ text = "ACCURATE", at }) => {
  const f = useCurrentFrame() - at;
  const p = interpolate(f, [4, 10], [0, 1], { ...clamp });
  const ax = 150 + (1 - p) * 260;
  const ay = 150 - (1 - p) * 160;
  return (
    <Svg w={300} h={360}>
      {[140, 104, 68, 32].map((r, i) => (
        <circle key={r} cx={150} cy={150} r={r} fill={i % 2 ? C.white : C.red} {...ink} />
      ))}
      {p > 0 ? (
        <g opacity={p}>
          <line x1={ax} y1={ay} x2={ax + 120} y2={ay - 74} {...ink} strokeWidth={10} />
          <path d={`M ${ax + 110} ${ay - 90} l 34 4 l -14 30 Z`} fill={C.green} {...ink} strokeWidth={5} />
        </g>
      ) : null}
      <T x={150} y={330} size={38} color={C.green}>
        {text}
      </T>
    </Svg>
  );
};

/**
 * Dotted route with three checkpoints that draws itself over 20 frames from `at`.
 * text = "A;B;C" checkpoint labels (default "You said;I thought;So I got").
 */
const Route: React.FC<PropProps> = ({ text = "You said;I thought;So...", at }) => {
  const f = useCurrentFrame() - at;
  const [a, b, c] = text.split(";");
  const p = interpolate(f, [0, 20], [0, 1], clamp);
  const d = "M 60 280 C 160 280 140 120 300 130 C 460 140 420 300 600 260";
  const pts: [number, number, string, string][] = [
    [60, 280, a, C.teal],
    [300, 130, b, C.brain],
    [600, 260, c, C.green],
  ];
  return (
    <Svg w={660} h={360}>
      <path d={d} fill="none" stroke={C.ink} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" pathLength={1000} strokeDashoffset={0} style={{ clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }} />
      {pts.map(([x, y, label, col], i) => {
        const o = interpolate(p, [i * 0.45, i * 0.45 + 0.1], [0, 1], clamp);
        return (
          <g key={i} opacity={o}>
            <circle cx={x} cy={y} r={26} fill={col} {...ink} />
            <rect x={x - 130} y={y + (i === 1 ? -120 : 40)} width={260} height={70} rx={10} fill={C.white} {...ink} strokeWidth={4} />
            <T x={x} y={y + (i === 1 ? -85 : 75)} size={38}>
              {label}
            </T>
          </g>
        );
      })}
    </Svg>
  );
};

/** Magnifying glass with a "?" or text inside the lens. */
const Magnifier: React.FC<PropProps> = ({ text = "true?" }) => (
  <Svg w={300} h={300}>
    <line x1={190} y1={190} x2={280} y2={280} {...ink} strokeWidth={30} />
    <line x1={190} y1={190} x2={280} y2={280} stroke={C.wood} strokeWidth={16} strokeLinecap="round" />
    <circle cx={120} cy={120} r={100} fill={C.white} {...ink} strokeWidth={14} />
    <T x={120} y={122} size={46} color={C.red}>
      {text}
    </T>
  </Svg>
);

/** Megaphone with sound lines that pulse. */
const Megaphone: React.FC<PropProps> = ({ at }) => {
  const f = useCurrentFrame() - at;
  const k = (f % 12) / 12;
  return (
    <Svg w={380} h={260}>
      <path d="M 40 100 L 200 30 L 200 230 L 40 160 Z" fill={C.red} {...ink} />
      <rect x={10} y={96} width={40} height={68} rx={8} fill={C.navy} {...ink} />
      <rect x={80} y={160} width={36} height={70} rx={8} fill={C.navy} {...ink} transform="rotate(-10 98 160)" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${230 + i * 40} ${80 - i * 16} Q ${270 + i * 46} 130 ${230 + i * 40} ${180 + i * 16}`} fill="none" {...ink} opacity={0.35 + 0.65 * ((k + i / 3) % 1)} />
      ))}
    </Svg>
  );
};

export const EXPLAIN_PROPS = { trophy: Trophy, target: Target, route: Route, magnifier: Magnifier, megaphone: Megaphone };
export const EXPLAIN_SIZES: Record<string, [number, number]> = {
  trophy: [280, 330],
  target: [300, 360],
  route: [660, 360],
  magnifier: [300, 300],
  megaphone: [380, 260],
};
