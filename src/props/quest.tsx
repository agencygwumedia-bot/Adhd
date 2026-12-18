/** Props for the side-quest video: shirt, laundry basket, water bottle, sink, sleeping whale. */
import React from "react";
import { C, STROKE } from "../theme";
import type { PropProps } from "./registry";

const ink = { stroke: C.ink, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Svg: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {children}
  </svg>
);

const Shirt: React.FC<PropProps> = () => (
  <Svg w={260} h={240}>
    <path d="M 80 20 L 20 60 L 50 110 L 70 98 L 70 220 L 190 220 L 190 98 L 210 110 L 240 60 L 180 20 Q 130 56 80 20 Z" fill={C.beige} {...ink} />
    <ellipse cx={120} cy={150} rx={22} ry={16} fill="#8A6A3E" stroke="none" />
    <ellipse cx={156} cy={186} rx={14} ry={10} fill="#8A6A3E" stroke="none" />
  </Svg>
);

const Basket: React.FC<PropProps> = () => (
  <Svg w={280} h={240}>
    <path d="M 30 70 L 250 70 L 226 220 L 54 220 Z" fill={C.wood} {...ink} />
    {[100, 140, 180].map((x) => (
      <line key={x} x1={x} y1={84} x2={x - 8 + (x - 140) * 0.1} y2={208} {...ink} strokeWidth={5} />
    ))}
    <path d="M 60 70 Q 90 20 140 40 Q 190 10 220 70" fill={C.teal} {...ink} />
  </Svg>
);

const Bottle: React.FC<PropProps> = ({ variant }) => (
  <Svg w={120} h={300}>
    <rect x={40} y={6} width={40} height={36} rx={8} fill={C.navy} {...ink} />
    <path d="M 40 42 L 80 42 Q 110 70 110 110 L 110 280 Q 110 294 96 294 L 24 294 Q 10 294 10 280 L 10 110 Q 10 70 40 42 Z" fill="#CFE8F0" {...ink} />
    {variant === "full" ? <path d="M 12 130 L 108 130 L 108 280 Q 108 292 96 292 L 24 292 Q 12 292 12 280 Z" fill={C.tear} stroke="none" /> : null}
  </Svg>
);

const Sink: React.FC<PropProps> = () => (
  <Svg w={360} h={300}>
    <path d="M 160 10 L 160 70 Q 160 90 200 90 L 240 90" fill="none" {...ink} strokeWidth={14} />
    <rect x={10} y={150} width={340} height={140} rx={12} fill={C.white} {...ink} />
    <path d="M 40 150 L 320 150 L 300 230 Q 296 244 280 244 L 80 244 Q 64 244 60 230 Z" fill="#CFE8F0" {...ink} />
  </Svg>
);

/** Sleeping whale; Zs drift above it. */
const Whale: React.FC<PropProps> = () => (
  <Svg w={460} h={300}>
    <path d="M 20 170 Q 20 60 180 60 Q 340 60 380 150 L 440 100 L 430 190 L 380 180 Q 340 260 180 260 Q 20 260 20 170 Z" fill="#6FA8DC" {...ink} />
    <path d="M 40 200 Q 180 250 360 190" fill="none" stroke="#CFE8F0" strokeWidth={22} strokeLinecap="round" />
    <path d="M 90 150 q 20 -14 40 0" fill="none" {...ink} />
    {[0, 1, 2].map((i) => (
      <text key={i} x={150 + i * 50} y={40 - i * 22} fontSize={34 + i * 12} fontWeight={700} fill={C.ink} style={{ fontFamily: "'Mali','Comic Neue',sans-serif" }}>
        z
      </text>
    ))}
  </Svg>
);

/** Two eighth notes (music). */
const Music: React.FC<PropProps> = () => (
  <Svg w={220} h={260}>
    <path d="M 70 40 L 190 20 L 190 190 L 70 210 Z" fill={C.brain} {...ink} />
    <line x1={70} y1={40} x2={70} y2={210} {...ink} />
    <line x1={190} y1={20} x2={190} y2={190} {...ink} />
    <ellipse cx={46} cy={214} rx={34} ry={26} fill={C.ink} />
    <ellipse cx={166} cy={194} rx={34} ry={26} fill={C.ink} />
  </Svg>
);

export const QUEST_PROPS = { shirt: Shirt, basket: Basket, bottle: Bottle, sink: Sink, whale: Whale, music: Music };
export const QUEST_SIZES: Record<string, [number, number]> = {
  shirt: [260, 240],
  basket: [280, 240],
  bottle: [120, 300],
  sink: [360, 300],
  whale: [460, 300],
  music: [220, 260],
};
