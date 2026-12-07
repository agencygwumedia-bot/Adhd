/** Props for the watermelon video: melon (whole / slice / rind), knife, trash bag, container, hurdles, sticky puddle. */
import React from "react";
import { C, STROKE } from "../theme";
import type { PropProps } from "./registry";

const ink = { stroke: C.ink, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Svg: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {children}
  </svg>
);
const MELON_GREEN = "#3F9B4F";
const MELON_DARK = "#2A6E37";
const FLESH = "#F2506B";

/** variant: "" whole, "slice" = wedge, "cubes", "rind" = eaten rind. */
const Melon: React.FC<PropProps> = ({ variant }) => {
  if (variant === "slice")
    return (
      <Svg w={320} h={200}>
        <path d="M 20 30 L 300 30 A 150 150 0 0 1 20 30 Z" fill={FLESH} {...ink} />
        <path d="M 20 30 L 300 30" stroke={C.ink} strokeWidth={STROKE} />
        <path d="M 30 44 L 290 44 A 140 140 0 0 1 30 44 Z" fill={FLESH} stroke="none" />
        <path d="M 12 32 L 308 32 A 160 160 0 0 1 12 32 Z" fill="none" stroke={MELON_GREEN} strokeWidth={14} strokeLinejoin="round" transform="translate(0 0)" opacity={0} />
        {[100, 160, 220].map((x, i) => (
          <ellipse key={x} cx={x} cy={70 + (i % 2) * 24} rx={7} ry={11} fill={C.ink} />
        ))}
      </Svg>
    );
  if (variant === "rind")
    return (
      <Svg w={320} h={160}>
        <path d="M 20 20 L 300 20 A 150 150 0 0 1 20 20 Z" fill={MELON_GREEN} {...ink} />
        <path d="M 60 20 L 260 20 A 110 110 0 0 1 60 20 Z" fill="#E8F5D0" {...ink} strokeWidth={5} />
      </Svg>
    );
  return (
    <Svg w={380} h={280}>
      <ellipse cx={190} cy={150} rx={176} ry={124} fill={MELON_GREEN} {...ink} />
      {[-90, -45, 0, 45, 90].map((dx) => (
        <path key={dx} d={`M ${190 + dx} ${28 + Math.abs(dx) * 0.18} Q ${190 + dx * 1.35} 150 ${190 + dx} ${272 - Math.abs(dx) * 0.18}`} fill="none" stroke={MELON_DARK} strokeWidth={14} strokeLinecap="round" />
      ))}
      <ellipse cx={190} cy={150} rx={176} ry={124} fill="none" {...ink} />
      <path d="M 190 28 q 4 -22 20 -28" fill="none" {...ink} />
    </Svg>
  );
};

const Knife: React.FC<PropProps> = () => (
  <Svg w={420} h={110}>
    <path d="M 120 30 L 400 30 Q 412 55 400 80 L 120 80 Z" fill="#DADFE4" {...ink} />
    <rect x={10} y={34} width={120} height={42} rx={16} fill={C.wood} {...ink} />
  </Svg>
);

const TrashBag: React.FC<PropProps> = ({ variant }) => (
  <Svg w={260} h={300}>
    <path d="M 70 70 C 20 110 6 200 40 270 Q 130 300 220 270 C 254 200 240 110 190 70 Z" fill={variant === "none" ? "none" : C.navy} {...ink} strokeDasharray={variant === "none" ? "16 14" : undefined} />
    {variant !== "none" && <path d="M 70 70 L 50 30 L 100 56 L 130 20 L 160 56 L 210 30 L 190 70 Z" fill={C.navy} {...ink} />}
  </Svg>
);

const Container: React.FC<PropProps> = ({ text }) => (
  <Svg w={300} h={190}>
    <path d="M 20 40 L 280 40 L 258 170 L 42 170 Z" fill="#CFE8F0" {...ink} />
    <rect x={10} y={20} width={280} height={26} rx={10} fill={C.white} {...ink} />
    {text ? <text x={150} y={118} textAnchor="middle" fontSize={44} fontWeight={700} fill={C.ink} style={{ fontFamily: "'Mali','Comic Neue',sans-serif" }}>{text}</text> : null}
  </Svg>
);

const Hurdles: React.FC<PropProps> = () => (
  <Svg w={760} h={240}>
    {[0, 1, 2, 3].map((i) => {
      const x = 40 + i * 190;
      const h = 90 + (i % 2) * 70;
      return (
        <g key={i}>
          <path d={`M ${x} 230 L ${x} ${230 - h} L ${x + 120} ${230 - h} L ${x + 120} 230`} fill="none" {...ink} />
          <rect x={x} y={230 - h} width={120} height={34} fill={i % 2 ? C.red : C.yellow} {...ink} />
        </g>
      );
    })}
  </Svg>
);

const Sticky: React.FC<PropProps> = () => (
  <Svg w={300} h={110}>
    <path d="M 20 60 Q 10 20 80 28 Q 130 0 190 24 Q 280 20 280 64 Q 292 100 220 98 Q 150 112 90 100 Q 20 104 20 60 Z" fill={C.yellow} {...ink} />
  </Svg>
);

export const MELON_PROPS = { melon: Melon, knife: Knife, trashBag: TrashBag, container: Container, hurdles: Hurdles, sticky: Sticky };
export const MELON_SIZES: Record<string, [number, number]> = {
  melon: [380, 280],
  knife: [420, 110],
  trashBag: [260, 300],
  container: [300, 190],
  hurdles: [760, 240],
  sticky: [300, 110],
};
