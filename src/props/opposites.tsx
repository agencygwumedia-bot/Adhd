/** Props for the "ADHD is a bundle of opposites" video. */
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
const T: React.FC<{ x: number; y: number; size?: number; color?: string; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, size = 40, color = C.ink, anchor = "middle", children }) => (
  <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontFamily={MALI} fontWeight={700} fontSize={size} fill={color}>
    {children}
  </text>
);

/** Crescent moon with a "3:00 AM" tag (text overrides the tag). */
const Moon: React.FC<PropProps> = ({ text = "3:00 AM" }) => (
  <Svg w={300} h={300}>
    <path d="M 190 30 A 120 120 0 1 0 270 210 A 100 100 0 1 1 190 30 Z" fill={C.yellow} {...ink} />
    {[
      [60, 50],
      [250, 70],
    ].map(([x, y]) => (
      <path key={x} d={`M ${x} ${y - 16} L ${x + 5} ${y - 5} L ${x + 16} ${y} L ${x + 5} ${y + 5} L ${x} ${y + 16} L ${x - 5} ${y + 5} L ${x - 16} ${y} L ${x - 5} ${y - 5} Z`} fill={C.yellow} {...ink} strokeWidth={4} />
    ))}
    {text ? (
      <g>
        <rect x={70} y={250} width={180} height={56} rx={12} fill={C.navy} {...ink} />
        <T x={160} y={279} size={34} color={C.white}>
          {text}
        </T>
      </g>
    ) : null}
  </Svg>
);

/**
 * Group-chat list. text = "Name;Name;…" (max 5). Rows tick in one by one from `at`, 4 frames apart,
 * each with an unread badge. variant = index of the row to highlight in red (optional).
 */
const Chats: React.FC<PropProps> = ({ text = "Family;Work;Book club;Gym;Besties", variant, at }) => {
  const f = useCurrentFrame() - at;
  const rows = text.split(";").slice(0, 5);
  const hi = variant !== undefined ? +variant : -1;
  const W = 560;
  const RH = 92;
  const cols = [C.teal, C.brain, C.yellow, C.green, C.beige];
  return (
    <Svg w={W} h={rows.length * RH + 20}>
      <rect x={4} y={4} width={W - 8} height={rows.length * RH + 12} rx={24} fill={C.white} {...ink} />
      {rows.map((r, i) => {
        const o = interpolate(f, [i * 4, i * 4 + 6], [0, 1], clamp);
        const y = 10 + i * RH;
        return (
          <g key={i} opacity={o} transform={`translate(${(1 - o) * 30} 0)`}>
            {i > 0 ? <line x1={24} y1={y} x2={W - 24} y2={y} stroke={C.ink} strokeWidth={3} /> : null}
            <circle cx={58} cy={y + RH / 2} r={30} fill={cols[i % cols.length]} {...ink} strokeWidth={5} />
            <T x={110} y={y + RH / 2} size={36} anchor="start" color={i === hi ? C.red : C.ink}>
              {r}
            </T>
            <circle cx={W - 60} cy={y + RH / 2} r={22} fill={C.red} {...ink} strokeWidth={4} />
            <T x={W - 60} y={y + RH / 2 + 1} size={24} color={C.white}>
              {String(((i * 7 + 3) % 40) + 2)}
            </T>
          </g>
        );
      })}
    </Svg>
  );
};

/** Acoustic guitar (new hobby). */
const Guitar: React.FC<PropProps> = () => (
  <Svg w={220} h={420}>
    <rect x={94} y={10} width={32} height={210} rx={6} fill={C.wood} {...ink} />
    <rect x={84} y={4} width={52} height={50} rx={10} fill={C.ink} />
    <path d="M 110 190 C 40 190 30 250 56 280 C 10 310 20 410 110 410 C 200 410 210 310 164 280 C 190 250 180 190 110 190 Z" fill={C.red} {...ink} />
    <circle cx={110} cy={300} r={28} fill={C.ink} />
    <rect x={80} y={354} width={60} height={14} rx={4} fill={C.ink} />
    {[100, 110, 120].map((x) => (
      <line key={x} x1={x} y1={50} x2={x} y2={360} stroke={C.white} strokeWidth={2} />
    ))}
  </Svg>
);

/** Coffee mug with steam (breakfast). */
const Mug: React.FC<PropProps> = ({ at }) => {
  const f = useCurrentFrame() - at;
  return (
    <Svg w={240} h={260}>
      {[80, 120, 160].map((x, i) => (
        <path key={x} d={`M ${x} 90 Q ${x - 14} 60 ${x} 40 Q ${x + 14} 20 ${x} 0`} fill="none" {...ink} strokeWidth={6} opacity={0.5 + 0.5 * Math.sin((f + i * 8) / 6)} />
      ))}
      <path d="M 180 140 Q 236 140 230 180 Q 224 216 176 210" fill="none" {...ink} strokeWidth={14} />
      <rect x={40} y={110} width={150} height={140} rx={18} fill={C.white} {...ink} />
      <rect x={40} y={150} width={150} height={40} fill={C.teal} {...ink} />
    </Svg>
  );
};

/** Tangled scribble of feelings with a label tag. */
const Yarn: React.FC<PropProps> = ({ text = "feelings" }) => (
  <Svg w={340} h={300}>
    <path
      d="M 60 150 C 60 40 260 40 270 130 C 280 230 90 250 100 160 C 110 80 230 90 220 160 C 210 220 130 200 140 150 C 150 110 200 120 190 160 M 40 200 C 120 260 250 250 300 170 M 90 70 C 160 120 230 60 290 100"
      fill="none"
      stroke={C.red}
      strokeWidth={10}
      strokeLinecap="round"
    />
    <rect x={90} y={240} width={160} height={52} rx={10} fill={C.white} {...ink} strokeWidth={4} />
    <T x={170} y={266} size={32}>
      {text}
    </T>
  </Svg>
);

/** Spotlight cone from the top of the frame down onto a character. Place centred above the head. */
const Spotlight: React.FC<PropProps> = () => (
  <Svg w={520} h={900}>
    <path d="M 210 40 L 310 40 L 500 900 L 20 900 Z" fill={C.yellow} opacity={0.6} />
    <rect x={190} y={0} width={140} height={60} rx={14} fill={C.navy} {...ink} />
  </Svg>
);

export const OPPOSITE_PROPS = { moon: Moon, chats: Chats, guitar: Guitar, mug: Mug, yarn: Yarn, spotlight: Spotlight };
export const OPPOSITE_SIZES: Record<string, [number, number]> = {
  moon: [300, 310],
  chats: [560, 480],
  guitar: [220, 420],
  mug: [240, 260],
  yarn: [340, 300],
  spotlight: [520, 900],
};
