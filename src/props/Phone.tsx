import React from "react";
import { C, STROKE } from "../theme";

/** Big floating phone prop (for Distraction / Glow beats). 180×300. */
export const PhoneProp: React.FC<{ notif?: boolean }> = ({ notif = true }) => (
  <svg width={180} height={300} viewBox="0 0 180 300" style={{ overflow: "visible", display: "block" }}>
    <g stroke={C.ink} strokeWidth={STROKE} strokeLinejoin="round" strokeLinecap="round">
      <rect x={10} y={10} width={160} height={280} rx={26} fill={C.navy} />
      <rect x={26} y={40} width={128} height={210} rx={8} fill={C.white} />
      <line x1={70} y1={268} x2={110} y2={268} />
      {notif ? (
        <g>
          <rect x={38} y={62} width={104} height={44} rx={10} fill={C.yellow} />
          <rect x={38} y={120} width={104} height={44} rx={10} fill={C.yellow} />
          <circle cx={156} cy={22} r={22} fill={C.red} />
        </g>
      ) : null}
    </g>
  </svg>
);
