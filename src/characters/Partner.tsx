import React from "react";
import { C } from "../theme";
import { ink } from "./parts";
import { Look, Rig } from "./rig";
import type { CharacterProps, Eyes } from "./types";

const WARM_RED = "#E4572E";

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
  const lash = (x: number, dir: number) => (
    <g key={x} fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round">
      <path d={`M ${x + dir * 14} 200 l ${dir * 14} -8`} />
      <path d={`M ${x + dir * 14} 210 l ${dir * 16} 0`} />
    </g>
  );
  return (
    <g>
      {/* blush */}
      <ellipse cx={176} cy={252} rx={20} ry={12} fill="#F4A6A6" />
      <ellipse cx={324} cy={252} rx={20} ry={12} fill="#F4A6A6" />
      {/* eyelashes on the outer corners */}
      {lash(204, -1)}
      {lash(296, 1)}
      <g fill="none" stroke={C.hairDark} strokeWidth={9} strokeLinecap="round">
        <path d={`M 178 ${y + o} Q 198 ${y + Math.min(o, i) - 8} 222 ${y + i}`} />
        <path d={`M 322 ${y + o} Q 302 ${y + Math.min(o, i) - 8} 278 ${y + i}`} />
      </g>
    </g>
  );
};

/** Partner — relationship topics / fellow ADHDer. Long dark hair with a bow, lashes, blush, red dress. */
const partnerLook: Look = {
  skin: C.skinLight,
  top: WARM_RED,
  pants: C.skinLight,
  shoe: C.white,
  socks: [C.white, C.white],
  head: (skin) => (
    <g>
      {/* long hair behind the head, falling past the shoulders */}
      <path
        d="M 104 190 Q 92 24 250 24 Q 408 24 396 190 L 410 400 Q 412 470 360 474 L 312 470 L 312 330 L 188 330 L 188 470 L 140 474 Q 88 470 90 400 Z"
        fill={C.hairDark}
        {...ink}
      />
      <circle cx={108} cy={214} r={24} fill={skin} {...ink} />
      <circle cx={392} cy={214} r={24} fill={skin} {...ink} />
      <rect x={112} y={44} width={276} height={304} rx={112} fill={skin} {...ink} />
      {/* small yellow earrings */}
      <circle cx={104} cy={250} r={10} fill={C.yellow} {...ink} strokeWidth={5} />
      <circle cx={396} cy={250} r={10} fill={C.yellow} {...ink} strokeWidth={5} />
    </g>
  ),
  hair: (
    <g>
      {/* side-swept bangs */}
      <path
        d="M 108 206 Q 90 44 250 30 Q 410 44 392 206 Q 384 136 330 112 Q 250 130 196 92 Q 150 150 108 206 Z"
        fill={C.hairDark}
        {...ink}
      />
      {/* bow */}
      <path d="M 150 62 L 100 30 L 104 98 Z" fill={C.red} {...ink} />
      <path d="M 150 62 L 196 22 L 206 84 Z" fill={C.red} {...ink} />
      <circle cx={150} cy={62} r={16} fill={C.red} {...ink} />
    </g>
  ),
  brows,
  neck: (
    <g>
      <path d="M 200 336 L 250 392 L 300 336" fill={C.skinLight} {...ink} />
    </g>
  ),
  skirt: <path d="M 172 560 L 328 560 L 372 700 Q 250 724 128 700 Z" fill={WARM_RED} {...ink} />,
  torsoDetails: (
    <g>
      {/* waist band */}
      <line x1={164} y1={588} x2={336} y2={588} {...ink} />
      <rect x={164} y={588} width={172} height={14} fill={C.yellow} stroke="none" />
      <line x1={164} y1={602} x2={336} y2={602} {...ink} />
    </g>
  ),
  eyeY: 206,
  eyeGap: 92,
  mouthY: 286,
};

export const Partner: React.FC<CharacterProps> = (props) => <Rig {...props} look={partnerLook} />;
