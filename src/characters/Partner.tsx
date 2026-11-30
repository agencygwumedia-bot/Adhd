import React from "react";
import { C } from "../theme";
import { ink } from "./parts";
import { Look, Rig } from "./rig";
import type { CharacterProps, Eyes } from "./types";

const WARM_RED = "#E4572E";

// Curly hair cloud: every circle is outlined first, then all are filled on top, so only the
// outer silhouette keeps its black line.
const CURLS: [number, number, number][] = [
  [112, 158, 38],
  [126, 96, 48],
  [184, 52, 52],
  [250, 36, 56],
  [316, 52, 52],
  [374, 96, 48],
  [388, 158, 38],
  [250, 84, 56],
  [192, 92, 42],
  [308, 92, 42],
];

/** Brow shapes keyed off the eyes, so the brows always match the expression. */
const brows = (eyes: Eyes) => {
  const y = 162;
  // [outer dy, inner dy] for the left brow (mirrored for the right)
  const shape: Record<Eyes, [number, number]> = {
    normal: [0, -4],
    side: [0, -4],
    closed: [4, 2],
    hearts: [-8, -14],
    wide: [-22, -26],
    teary: [4, -18],
    spiral: [6, -16],
    angry: [-10, 14],
  };
  const [o, i] = shape[eyes];
  return (
    <g fill="none" stroke={C.hairDark} strokeWidth={12} strokeLinecap="round">
      <path d={`M 172 ${y + o} Q 196 ${y + Math.min(o, i) - 10} 222 ${y + i}`} />
      <path d={`M 328 ${y + o} Q 304 ${y + Math.min(o, i) - 10} 278 ${y + i}`} />
    </g>
  );
};

/** Partner — relationship topics / fellow ADHDer. Warm red top, curly dark hair, expressive brows. */
const partnerLook: Look = {
  skin: C.skinLight,
  top: WARM_RED,
  pants: C.navy,
  shoe: C.white,
  socks: [C.white, C.white],
  head: (skin) => (
    <g>
      <circle cx={108} cy={214} r={26} fill={skin} {...ink} />
      <circle cx={392} cy={214} r={26} fill={skin} {...ink} />
      <rect x={112} y={40} width={276} height={308} rx={110} fill={skin} {...ink} />
      {/* small yellow earrings */}
      <circle cx={102} cy={250} r={10} fill={C.yellow} {...ink} strokeWidth={5} />
      <circle cx={398} cy={250} r={10} fill={C.yellow} {...ink} strokeWidth={5} />
    </g>
  ),
  hair: (
    <g>
      {CURLS.map(([x, y, r], i) => (
        <circle key={`o${i}`} cx={x} cy={y} r={r} fill={C.hairDark} {...ink} />
      ))}
      {CURLS.map(([x, y, r], i) => (
        <circle key={`f${i}`} cx={x} cy={y} r={r - 3.5} fill={C.hairDark} />
      ))}
    </g>
  ),
  brows,
  neck: (
    <g>
      <path d="M 196 336 L 250 400 L 304 336" fill={C.skinLight} {...ink} />
    </g>
  ),
  torsoDetails: (
    <g>
      <line x1={164} y1={590} x2={336} y2={590} {...ink} />
    </g>
  ),
  eyeY: 206,
  eyeGap: 92,
  mouthY: 286,
};

export const Partner: React.FC<CharacterProps> = (props) => <Rig {...props} look={partnerLook} />;
