/** Props for the "uncool dolphin" video: pasta → Italy → Venice → boats → Titanic → karaoke mic. */
import React from "react";
import { C, STROKE } from "../theme";
import { MALI } from "../font";
import type { PropProps } from "./registry";

const ink = { stroke: C.ink, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Svg: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {children}
  </svg>
);
const Tag: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily={MALI} fontWeight={700} fontSize={66} fill={C.ink}>
    {text}
  </text>
);

/** Bowl of spaghetti with a fork. */
const Pasta: React.FC<PropProps> = ({ text }) => (
  <Svg w={300} h={250}>
    {text ? <Tag x={150} y={-30} text={text} /> : null}
    <path d="M 40 110 C 30 60 90 30 150 40 C 210 30 270 60 260 110 Z" fill={C.yellow} {...ink} />
    <path d="M 80 100 C 90 60 120 60 130 100 M 130 100 C 140 56 180 56 190 100 M 170 100 C 190 66 220 70 228 100" fill="none" {...ink} strokeWidth={5} />
    <circle cx={120} cy={56} r={14} fill={C.red} {...ink} strokeWidth={5} />
    <circle cx={190} cy={60} r={12} fill={C.red} {...ink} strokeWidth={5} />
    <path d="M 20 110 L 280 110 C 280 190 230 232 150 232 C 70 232 20 190 20 110 Z" fill={C.white} {...ink} />
    <path d="M 60 140 L 240 140" stroke={C.red} strokeWidth={9} strokeLinecap="round" />
    <path d="M 262 20 L 232 120 M 250 20 L 262 52 M 262 20 L 274 52" fill="none" {...ink} strokeWidth={6} />
  </Svg>
);

/** Italy: boot-shaped country in flag stripes (green / white / red). */
const Italy: React.FC<PropProps> = ({ text = "Italy" }) => (
  <Svg w={300} h={360}>
    <defs>
      <clipPath id="boot">
        <path d="M 40 40 C 90 0 150 20 190 10 L 214 60 L 186 112 C 214 150 240 190 270 220 L 298 268 L 252 284 L 214 244 C 190 224 172 196 158 170 C 150 220 156 270 170 300 L 148 340 L 108 332 C 112 290 100 250 96 200 C 90 150 50 130 20 120 Z" />
      </clipPath>
    </defs>
    <g clipPath="url(#boot)">
      <rect x={0} y={0} width={100} height={360} fill={C.green} />
      <rect x={100} y={0} width={100} height={360} fill={C.white} />
      <rect x={200} y={0} width={100} height={360} fill={C.red} />
    </g>
    <path d="M 40 40 C 90 0 150 20 190 10 L 214 60 L 186 112 C 214 150 240 190 270 220 L 298 268 L 252 284 L 214 244 C 190 224 172 196 158 170 C 150 220 156 270 170 300 L 148 340 L 108 332 C 112 290 100 250 96 200 C 90 150 50 130 20 120 Z" fill="none" {...ink} />
    <ellipse cx={30} cy={360} rx={0} ry={0} />
    <Tag x={150} y={-40} text={text} />
  </Svg>
);

/** Venice gondola on wavy water. */
const Venice: React.FC<PropProps> = ({ text = "Venice" }) => (
  <Svg w={420} h={260}>
    <path d="M 20 150 C 80 190 330 190 400 130 C 380 190 300 230 210 230 C 110 230 40 200 20 150 Z" fill={C.ink} {...ink} />
    <path d="M 20 150 C 60 160 90 150 120 130 L 330 130 C 360 140 380 140 400 130" fill="none" {...ink} />
    <rect x={180} y={80} width={80} height={50} rx={8} fill={C.red} {...ink} />
    <line x1={110} y1={20} x2={300} y2={200} {...ink} strokeWidth={9} />
    <path d="M 0 250 q 30 -22 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0" fill="none" stroke={C.teal} strokeWidth={9} strokeLinecap="round" />
    <Tag x={210} y={-44} text={text} />
  </Svg>
);

/** Titanic-style liner: black hull, white deck, four funnels. */
const Ship: React.FC<PropProps> = ({ text = "Titanic" }) => (
  <Svg w={460} h={260}>
    {[130, 200, 270, 340].map((x) => (
      <g key={x}>
        <rect x={x - 22} y={36} width={44} height={74} fill={C.yellow} {...ink} />
        <rect x={x - 22} y={36} width={44} height={20} fill={C.ink} {...ink} />
      </g>
    ))}
    <rect x={70} y={108} width={330} height={40} fill={C.white} {...ink} />
    {[100, 150, 200, 250, 300, 350].map((x) => (
      <circle key={x} cx={x} cy={128} r={8} fill={C.tear} {...ink} strokeWidth={4} />
    ))}
    <path d="M 20 148 L 440 148 L 396 218 L 70 218 Z" fill={C.ink} {...ink} />
    <path d="M 20 148 L 440 148" stroke={C.red} strokeWidth={9} strokeLinecap="round" />
    <path d="M 0 250 q 30 -22 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0" fill="none" stroke={C.teal} strokeWidth={9} strokeLinecap="round" />
    <Tag x={230} y={-40} text={text} />
  </Svg>
);

/** Karaoke microphone with music notes. */
const Mic: React.FC<PropProps> = ({ text }) => (
  <Svg w={300} h={340}>
    <path d="M 96 120 L 150 260 L 190 244 L 136 104 Z" fill={C.navy} {...ink} />
    <circle cx={110} cy={80} r={62} fill={C.brain} {...ink} />
    <path d="M 62 60 L 150 100 M 56 88 L 160 128 M 76 36 L 142 62" fill="none" {...ink} strokeWidth={4} />
    <path d="M 240 40 L 240 110 M 240 40 L 280 54 L 280 70 L 240 56" fill="none" {...ink} />
    <ellipse cx={226} cy={114} rx={18} ry={13} fill={C.ink} {...ink} />
    {text ? <Tag x={150} y={322} text={text} /> : null}
  </Svg>
);

export const UNCOOL_PROPS = { pasta: Pasta, italy: Italy, venice: Venice, ship: Ship, mic: Mic };
export const UNCOOL_SIZES: Record<string, [number, number]> = {
  pasta: [300, 250],
  italy: [300, 360],
  venice: [420, 260],
  ship: [460, 260],
  mic: [300, 340],
};
