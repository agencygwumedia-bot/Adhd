import React from "react";
import { C } from "../theme";
import { ink } from "./parts";
import { Look, Rig } from "./rig";
import type { CharacterProps } from "./types";

const SUIT = "#8C9099";
const SUIT_DARK = "#6E727B";

/** Boss — work topics. Grey suit, white collar, navy tie, short flat-top hair, clipboard in the left hand. */
const bossLook: Look = {
  skin: C.skinDeep,
  top: SUIT,
  pants: SUIT_DARK,
  shoe: C.ink,
  socks: [C.ink, C.ink],
  head: (skin) => (
    <g>
      <circle cx={110} cy={214} r={26} fill={skin} {...ink} />
      <circle cx={390} cy={214} r={26} fill={skin} {...ink} />
      <rect x={114} y={44} width={272} height={304} rx={96} fill={skin} {...ink} />
    </g>
  ),
  hair: <path d="M 116 178 L 116 74 Q 120 36 170 34 L 330 34 Q 380 36 384 74 L 384 178 L 362 120 L 138 120 Z" fill={C.hairDark} {...ink} />,
  neck: (
    <g>
      <path d="M 198 340 L 250 388 L 222 410 L 192 362 Z" fill={C.white} {...ink} />
      <path d="M 302 340 L 250 388 L 278 410 L 308 362 Z" fill={C.white} {...ink} />
    </g>
  ),
  torsoDetails: (
    <g>
      {/* lapels + tie */}
      <path d="M 250 388 L 238 410 L 250 520 L 262 410 Z" fill={C.navy} {...ink} />
      <path d="M 192 362 L 226 470 L 200 470 L 174 380" fill={SUIT_DARK} {...ink} />
      <path d="M 308 362 L 274 470 L 300 470 L 326 380" fill={SUIT_DARK} {...ink} />
      <circle cx={250} cy={560} r={8} fill={C.ink} />
      {/* clipboard (held by the left hand, which is drawn on top) */}
      <g transform="rotate(-8 140 520)">
        <rect x={70} y={440} width={140} height={180} rx={10} fill={C.wood} {...ink} />
        <rect x={86} y={466} width={108} height={138} rx={4} fill={C.white} {...ink} strokeWidth={5} />
        <rect x={110} y={428} width={60} height={26} rx={6} fill={C.ink} />
        <line x1={100} y1={500} x2={180} y2={500} {...ink} strokeWidth={5} />
        <line x1={100} y1={530} x2={180} y2={530} {...ink} strokeWidth={5} />
        <line x1={100} y1={560} x2={156} y2={560} {...ink} strokeWidth={5} />
      </g>
    </g>
  ),
  eyeY: 214,
  eyeGap: 92,
  mouthY: 290,
};

export const Boss: React.FC<CharacterProps> = (props) => <Rig {...props} look={bossLook} />;
