/** Props for the "nightmares" video: car (side view) and a night overlay. */
import React from "react";
import { C, STROKE } from "../theme";
import type { PropProps } from "./registry";

const ink = { stroke: C.ink, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Side-view car, facing right. */
const Car: React.FC<PropProps> = () => (
  <svg width={520} height={240} viewBox="0 0 520 240" style={{ overflow: "visible", display: "block" }}>
    <path d="M 10 170 L 10 130 Q 10 110 40 104 L 130 96 L 190 28 Q 200 18 220 18 L 340 18 Q 360 18 372 34 L 420 96 L 480 106 Q 510 112 510 140 L 510 170 Z" fill={C.red} {...ink} />
    <path d="M 160 94 L 204 40 L 258 40 L 258 94 Z" fill={C.tear} {...ink} />
    <path d="M 278 94 L 278 40 L 340 40 L 386 94 Z" fill={C.tear} {...ink} />
    {[130, 392].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={178} r={46} fill={C.ink} {...ink} />
        <circle cx={cx} cy={178} r={18} fill={C.beige} {...ink} strokeWidth={5} />
      </g>
    ))}
  </svg>
);

/** Full-frame night tint (flat navy at 62%). Place at x 540, y 960. */
const Dark: React.FC<PropProps> = () => <div style={{ width: 1080, height: 1920, background: C.navy, opacity: 0.62 }} />;

export const NIGHT_PROPS = { car: Car, dark: Dark };
export const NIGHT_SIZES: Record<string, [number, number]> = { car: [520, 240], dark: [1080, 1920] };
