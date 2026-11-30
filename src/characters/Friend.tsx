import React from "react";
import { C } from "../theme";
import { ink } from "./parts";
import { Look, Rig } from "./rig";
import type { CharacterProps } from "./types";

/** Friend — the neurotypical contrast. Tidy side-parted hair, beige sweater, calm face. */
const friendLook: Look = {
  skin: C.skinLight,
  top: C.beige,
  pants: C.navy,
  shoe: C.hairBrown,
  socks: [C.navy, C.navy],
  head: (skin) => (
    <g>
      <circle cx={112} cy={212} r={26} fill={skin} {...ink} />
      <circle cx={388} cy={212} r={26} fill={skin} {...ink} />
      <ellipse cx={250} cy={192} rx={142} ry={158} fill={skin} {...ink} />
    </g>
  ),
  hair: (
    <path
      d="M 110 200 Q 96 40 250 32 Q 404 40 390 200 Q 384 128 330 112 Q 262 104 196 72 Q 186 120 140 136 Q 116 156 110 200 Z"
      fill={C.hairBrown}
      {...ink}
    />
  ),
  neck: (
    <g>
      {/* shirt collar under the sweater */}
      <path d="M 196 344 L 250 392 L 222 412 L 190 366 Z" fill={C.white} {...ink} />
      <path d="M 304 344 L 250 392 L 278 412 L 310 366 Z" fill={C.white} {...ink} />
    </g>
  ),
  torsoDetails: (
    <g>
      <line x1={164} y1={590} x2={336} y2={590} {...ink} />
    </g>
  ),
  eyeY: 204,
  eyeGap: 90,
  mouthY: 284,
};

export const Friend: React.FC<CharacterProps> = (props) => <Rig {...props} look={friendLook} />;
