/** Props for the "ADHD friendships" video: plan cards, mask, voice note, couch. */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { MALI } from "../font";
import { C, STROKE } from "../theme";
import type { PropProps } from "./registry";

const ink = { stroke: C.ink, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Svg: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {children}
  </svg>
);
const T: React.FC<{ x: number; y: number; size?: number; color?: string; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, size = 40, color = C.ink, anchor = "middle", children }) => (
  <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontFamily={MALI} fontWeight={700} fontSize={size} fill={color}>
    {children}
  </text>
);

const Lock: React.FC<{ x: number; y: number; open?: boolean }> = ({ x, y, open }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={open ? "M -30 -10 L -30 -50 A 30 30 0 0 1 30 -50 L 30 -40" : "M -30 -10 L -30 -50 A 30 30 0 0 1 30 -50 L 30 -10"} fill="none" {...ink} strokeWidth={12} transform={open ? "translate(-34 -14)" : undefined} />
    <rect x={-50} y={-14} width={100} height={84} rx={12} fill={C.yellow} {...ink} />
    <circle cx={0} cy={20} r={9} fill={C.ink} />
  </g>
);

/**
 * Subscription plan card. text = "TITLE;feature;feature;…".
 * variant: "basic" (beige band) | "premium" (yellow band + star) | "locked" (premium with padlock) |
 * "unlocked" (premium with open padlock).
 */
const Plan: React.FC<PropProps> = ({ text = "BASIC", variant = "basic" }) => {
  const [title, ...feats] = text.split(";");
  const premium = variant !== "basic";
  const W = 420;
  const H = 560;
  return (
    <Svg w={W} h={H}>
      <rect x={4} y={4} width={W - 8} height={H - 8} rx={22} fill={C.white} {...ink} />
      <path d={`M 4 26 A 22 22 0 0 1 26 4 L ${W - 26} 4 A 22 22 0 0 1 ${W - 4} 26 L ${W - 4} 120 L 4 120 Z`} fill={premium ? C.yellow : C.beige} {...ink} />
      <T x={W / 2} y={64} size={premium ? 54 : 58}>
        {title}
      </T>
      {feats.map((ft, i) => (
        <g key={i}>
          <path d={`M 40 ${170 + i * 72} l 14 16 l 26 -32`} fill="none" {...ink} stroke={premium ? C.red : C.green} strokeWidth={10} />
          <T x={100} y={170 + i * 72} size={34} anchor="start">
            {ft}
          </T>
        </g>
      ))}
      {variant === "locked" || variant === "unlocked" ? <Lock x={W / 2} y={H - 96} open={variant === "unlocked"} /> : null}
    </Svg>
  );
};

/** Domino mask, sized to sit over a rig face (eyes 96 apart). Place at (char x, ground − 640). */
const Mask: React.FC<PropProps> = () => (
  <Svg w={300} h={120}>
    <path
      fillRule="evenodd"
      d="M 10 40 Q 20 6 90 10 Q 130 12 150 30 Q 170 12 210 10 Q 280 6 290 40 Q 296 100 220 108 Q 175 112 150 84 Q 125 112 80 108 Q 4 100 10 40 Z
         M 72 56 a 30 22 0 1 0 60 0 a 30 22 0 1 0 -60 0 Z M 168 56 a 30 22 0 1 0 60 0 a 30 22 0 1 0 -60 0 Z"
      fill={C.navy}
      {...ink}
    />
    <path d="M 10 44 L -30 30 M 290 44 L 330 30" fill="none" {...ink} />
  </Svg>
);

/** Chat voice-note bubble. text = duration ("9:04"), variant = timestamp ("1:07 AM"). Waveform pulses. */
const VoiceNote: React.FC<PropProps> = ({ text = "9:04", variant = "1:07 AM", at }) => {
  const f = useCurrentFrame() - at;
  const bars = 16;
  return (
    <Svg w={600} h={190}>
      <path d="M 30 4 L 570 4 A 26 26 0 0 1 596 30 L 596 120 A 26 26 0 0 1 570 146 L 70 146 L 26 178 L 34 140 Q 4 134 4 110 L 4 30 A 26 26 0 0 1 30 4 Z" fill={C.teal} {...ink} />
      <circle cx={70} cy={75} r={40} fill={C.white} {...ink} />
      <path d="M 58 54 L 90 75 L 58 96 Z" fill={C.ink} />
      {Array.from({ length: bars }).map((_, i) => {
        const h = 14 + 44 * Math.abs(Math.sin(i * 1.7 + 0.6)) * (0.75 + 0.25 * Math.sin((f + i * 5) / 4));
        return <line key={i} x1={140 + i * 20} y1={75 - h / 2} x2={140 + i * 20} y2={75 + h / 2} stroke={C.white} strokeWidth={9} strokeLinecap="round" />;
      })}
      <T x={530} y={75} size={38} color={C.white}>
        {text}
      </T>
      <text x={592} y={176} textAnchor="end" dominantBaseline="central" fontFamily={MALI} fontWeight={700} fontSize={36} fill={C.red}>
        {variant}
      </text>
    </Svg>
  );
};

/** Flat couch with a cushion (a safe place to rest). */
const Couch: React.FC<PropProps> = () => (
  <Svg w={620} h={300}>
    <rect x={70} y={20} width={480} height={150} rx={30} fill={C.teal} {...ink} />
    <rect x={70} y={150} width={480} height={80} rx={16} fill={C.teal} {...ink} />
    <rect x={10} y={100} width={100} height={150} rx={30} fill={C.teal} {...ink} />
    <rect x={510} y={100} width={100} height={150} rx={30} fill={C.teal} {...ink} />
    <rect x={150} y={70} width={130} height={90} rx={22} fill={C.yellow} {...ink} transform="rotate(-8 215 115)" />
    <line x1={40} y1={250} x2={40} y2={290} {...ink} strokeWidth={14} />
    <line x1={580} y1={250} x2={580} y2={290} {...ink} strokeWidth={14} />
  </Svg>
);

/** Flat "Zz" letters drifting up (sleep / rest). */
const Zzz: React.FC<PropProps> = ({ at }) => {
  const f = useCurrentFrame() - at;
  return (
    <Svg w={200} h={220}>
      {[0, 1, 2].map((i) => {
        const y = 190 - i * 70 - interpolate((f + i * 10) % 30, [0, 30], [0, 16]);
        return (
          <T key={i} x={40 + i * 60} y={y} size={50 + i * 14} color={C.navy}>
            Z
          </T>
        );
      })}
    </Svg>
  );
};

export const FRIEND_PROPS = { plan: Plan, mask: Mask, voiceNote: VoiceNote, couch: Couch, zzz: Zzz };
export const FRIEND_SIZES: Record<string, [number, number]> = {
  plan: [420, 560],
  mask: [300, 120],
  voiceNote: [600, 190],
  couch: [620, 300],
  zzz: [200, 220],
};
