import React from "react";
import { C } from "../theme";
import { ink } from "./parts";
import { Look, Rig } from "./rig";
import type { CharacterProps } from "./types";

/** Host — the ADHDer. Teal hoodie, messy dark hair, one red + one yellow sock. */
const hostLook: Look = {
  skin: C.skinMedium,
  top: C.teal,
  pants: C.navy,
  shoe: C.white,
  socks: [C.red, C.yellow],
  head: (skin) => (
    <g>
      <circle cx={106} cy={210} r={28} fill={skin} {...ink} />
      <circle cx={394} cy={210} r={28} fill={skin} {...ink} />
      <rect x={110} y={34} width={280} height={314} rx={104} fill={skin} {...ink} />
    </g>
  ),
  hair: (
    <path
      d="M 104 210 L 92 128 L 64 104 L 112 88 L 112 38 L 160 34 L 184 2 L 224 22 L 262 -4 L 292 22 L 336 8 L 344 38 L 392 50 L 386 90 L 424 124 L 396 210
         Q 388 150 340 132 L 316 104 L 290 138 L 248 112 L 214 144 L 186 112 L 160 140 Q 116 150 104 210 Z"
      fill={C.hairDark}
      {...ink}
    />
  ),
  neck: (
    <g>
      <path d="M 158 352 Q 250 300 342 352 Q 300 408 250 408 Q 200 408 158 352 Z" fill={C.teal} {...ink} />
    </g>
  ),
  torsoDetails: (
    <g>
      {/* kangaroo pocket */}
      <path d="M 196 498 L 304 498 L 322 572 L 178 572 Z" fill={C.teal} {...ink} />
      {/* hem */}
      <line x1={164} y1={590} x2={336} y2={590} {...ink} />
      {/* drawstrings */}
      <line x1={226} y1={400} x2={222} y2={460} {...ink} />
      <line x1={274} y1={400} x2={278} y2={460} {...ink} />
    </g>
  ),
};

export const Host: React.FC<CharacterProps> = (props) => <Rig {...props} look={hostLook} />;
