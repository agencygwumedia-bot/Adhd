/**
 * Prop library. Every prop is flat SVG with 7px black outlines, drawn at 1:1 frame scale,
 * centred on its (x, y) in beats.json. Add new props here and in SIZES.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { MALI } from "../font";
import { C, STROKE } from "../theme";
import { PhoneProp } from "./Phone";
import { WORK_PROPS, WORK_SIZES } from "./work";
import { FRIEND_PROPS, FRIEND_SIZES } from "./friends";
import { OPPOSITE_PROPS, OPPOSITE_SIZES } from "./opposites";
import { EXPLAIN_PROPS, EXPLAIN_SIZES } from "./explain";
import { DOLPHIN_PROPS, DOLPHIN_SIZES } from "./dolphin";
import { NIGHT_PROPS, NIGHT_SIZES } from "./nightmare";
import { MELON_PROPS, MELON_SIZES } from "./melon";
import { QUEST_PROPS, QUEST_SIZES } from "./quest";

export type PropProps = { text?: string; variant?: string; at: number };

const ink = { stroke: C.ink, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Svg: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {children}
  </svg>
);
const Label: React.FC<{ x: number; y: number; size?: number; color?: string; children: React.ReactNode; bold?: boolean }> = ({
  x,
  y,
  size = 40,
  color = C.ink,
  bold = true,
  children,
}) => (
  <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily={MALI} fontWeight={bold ? 700 : 400} fontSize={size} fill={color}>
    {children}
  </text>
);

/** Sticky note / tiny task card with text. */
const Note: React.FC<PropProps> = ({ text = "Reply to email" }) => (
  <Svg w={260} h={200}>
    <rect x={4} y={4} width={252} height={192} rx={10} fill={C.yellow} {...ink} />
    <foreignObject x={20} y={20} width={220} height={160}>
      <div
        style={{
          width: 220,
          height: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          fontFamily: MALI,
          fontWeight: 700,
          fontSize: 34,
          lineHeight: 1.15,
          color: C.ink,
        }}
      >
        {text}
      </div>
    </foreignObject>
  </Svg>
);

/** Brick wall with a label painted on it (task paralysis: "shame"). */
const BrickWall: React.FC<PropProps> = ({ text = "SHAME" }) => {
  const W = 760;
  const H = 520;
  const rows = 6;
  const bh = H / rows;
  const bw = 152;
  return (
    <Svg w={W} h={H}>
      <rect x={0} y={0} width={W} height={H} fill={C.brick} {...ink} />
      {Array.from({ length: rows - 1 }).map((_, r) => (
        <line key={`h${r}`} x1={0} y1={(r + 1) * bh} x2={W} y2={(r + 1) * bh} {...ink} />
      ))}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: 6 }).map((__, c) => {
          const x = c * bw + (r % 2 ? bw / 2 : 0);
          return x > 0 && x < W ? <line key={`v${r}-${c}`} x1={x} y1={r * bh} x2={x} y2={(r + 1) * bh} {...ink} /> : null;
        }),
      )}
      <rect x={W / 2 - 230} y={H / 2 - 62} width={460} height={124} rx={10} fill={C.white} {...ink} />
      <Label x={W / 2} y={H / 2 + 2} size={86} color={C.red}>
        {text}
      </Label>
    </Svg>
  );
};

/** Open door (the way through the wall). */
const Door: React.FC<PropProps> = ({ text }) => (
  <Svg w={240} h={400}>
    <rect x={4} y={4} width={232} height={392} rx={8} fill={C.ink} {...ink} />
    <path d="M 4 4 L 150 40 L 150 380 L 4 396 Z" fill={C.wood} {...ink} />
    <circle cx={128} cy={214} r={10} fill={C.yellow} {...ink} />
    {text ? (
      <Label x={196} y={-40} size={40} color={C.red}>
        {text}
      </Label>
    ) : null}
  </Svg>
);

/** Clock. variant "melting" droops the bottom; "skip" spins the hands fast. */
const Clock: React.FC<PropProps> = ({ variant, at }) => {
  const f = useCurrentFrame();
  const t = f - at;
  const spin = variant === "skip" ? t * 24 : 0;
  const melt = variant === "melting" ? interpolate(t, [0, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const body =
    melt > 0
      ? `M 30 150 A 120 120 0 0 1 270 150 L 270 ${190 + 70 * melt} Q 240 ${230 + 110 * melt} 205 ${210 + 60 * melt} Q 180 ${250 + 120 * melt} 150 ${230 + 50 * melt} Q 110 ${250 + 90 * melt} 80 ${215 + 40 * melt} Q 45 ${230 + 30 * melt} 30 ${190 + 20 * melt} Z`
      : "M 30 150 A 120 120 0 1 1 270 150 A 120 120 0 1 1 30 150 Z";
  return (
    <Svg w={300} h={300}>
      <path d={body} fill={C.white} {...ink} />
      {[0, 90, 180, 270].map((a) => (
        <line key={a} x1={150} y1={50} x2={150} y2={68} {...ink} transform={`rotate(${a} 150 150)`} />
      ))}
      <line x1={150} y1={150} x2={150} y2={86} {...ink} strokeWidth={9} transform={`rotate(${spin} 150 150)`} />
      <line x1={150} y1={150} x2={196} y2={150} {...ink} strokeWidth={9} transform={`rotate(${spin / 12} 150 150)`} />
      <circle cx={150} cy={150} r={9} fill={C.ink} />
    </Svg>
  );
};

/** Open laptop, screen facing the viewer. */
const Laptop: React.FC<PropProps> = ({ text }) => (
  <Svg w={320} h={230}>
    <rect x={30} y={4} width={260} height={176} rx={12} fill={C.navy} {...ink} />
    <rect x={48} y={22} width={224} height={140} rx={4} fill={C.white} {...ink} />
    {text ? (
      <Label x={160} y={92} size={30}>
        {text}
      </Label>
    ) : null}
    <path d="M 4 196 L 316 196 L 296 226 L 24 226 Z" fill={C.beige} {...ink} />
  </Svg>
);

/** Battery meter. text = percentage, e.g. "20%". Bar colour follows the number. */
const Battery: React.FC<PropProps> = ({ text = "100%" }) => {
  const pct = Math.max(0, Math.min(100, parseInt(text, 10) || 0));
  const col = pct > 50 ? C.green : pct > 20 ? C.yellow : C.badRed;
  return (
    <Svg w={260} h={130}>
      <rect x={4} y={4} width={226} height={122} rx={16} fill={C.white} {...ink} />
      <rect x={232} y={40} width={22} height={50} rx={6} fill={C.ink} />
      {pct > 0 ? <rect x={22} y={22} width={(190 * pct) / 100} height={86} rx={6} fill={col} {...ink} /> : null}
      <Label x={117} y={66} size={44}>
        {text}
      </Label>
    </Svg>
  );
};

/** Big checkbox; variant "checked" adds the tick. */
const Checkbox: React.FC<PropProps> = ({ variant, text }) => (
  <Svg w={420} h={130}>
    <rect x={4} y={14} width={102} height={102} rx={14} fill={C.white} {...ink} />
    {variant === "checked" ? <path d="M 24 64 L 50 92 L 96 30" fill="none" {...ink} stroke={C.green} strokeWidth={16} /> : null}
    {text ? (
      <text x={134} y={68} dominantBaseline="central" fontFamily={MALI} fontWeight={700} fontSize={46} fill={C.ink}>
        {text}
      </text>
    ) : null}
  </Svg>
);

/** Two flat bars growing from the ground: "Importance" tall, "Interest" short. text = "a,b" heights 0–100. */
const Bars: React.FC<PropProps> = ({ text = "90,25", variant = "Importance,Interest", at }) => {
  const f = useCurrentFrame();
  const g = interpolate(f - at, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const [a, b] = text.split(",").map((n) => +n);
  const [la, lb] = variant.split(",");
  const H = 420;
  return (
    <Svg w={520} h={H + 70}>
      <line x1={10} y1={H} x2={510} y2={H} {...ink} />
      <rect x={70} y={H - (H - 30) * (a / 100) * g} width={150} height={(H - 30) * (a / 100) * g} fill={C.green} {...ink} />
      <rect x={300} y={H - (H - 30) * (b / 100) * g} width={150} height={(H - 30) * (b / 100) * g} fill={C.badRed} {...ink} />
      <Label x={145} y={H + 40} size={34}>
        {la}
      </Label>
      <Label x={375} y={H + 40} size={34}>
        {lb}
      </Label>
    </Svg>
  );
};

/** Pile of small tasks (paper sheets) – the "too much" heap. */
const Pile: React.FC<PropProps> = () => (
  <Svg w={300} h={240}>
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={30 + (i % 2) * 20} y={170 - i * 34} width={220} height={60} rx={6} fill={i % 2 ? C.white : C.beige} {...ink} transform={`rotate(${((i % 3) - 1) * 4} 150 ${200 - i * 34})`} />
    ))}
  </Svg>
);

/** Text card (white rectangle, 4px outline) for words that need to sit on screen. */
const Card: React.FC<PropProps> = ({ text = "" }) => (
  <div
    style={{
      background: C.white,
      border: `4px solid ${C.ink}`,
      borderRadius: 12,
      padding: "16px 26px",
      fontFamily: MALI,
      fontWeight: 700,
      fontSize: 40,
      color: C.ink,
      whiteSpace: "nowrap",
      lineHeight: 1.2,
    }}
  >
    {text}
  </div>
);

/** Wrapped bold text inside an svg box. */
const BoxText: React.FC<{ x: number; y: number; w: number; h: number; size?: number; color?: string; children: React.ReactNode }> = ({ x, y, w, h, size = 40, color = C.ink, children }) => (
  <foreignObject x={x} y={y} width={w} height={h}>
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: MALI, fontWeight: 700, fontSize: size, lineHeight: 1.1, color }}>
      {children}
    </div>
  </foreignObject>
);

/** Flat red heart. */
const Heart: React.FC<PropProps> = () => (
  <Svg w={240} h={220}>
    <path d="M 120 210 C 60 160 6 120 6 66 C 6 30 34 6 66 6 C 92 6 110 22 120 44 C 130 22 148 6 174 6 C 206 6 234 30 234 66 C 234 120 180 160 120 210 Z" fill={C.red} {...ink} />
  </Svg>
);

/** Birthday cake with three candles. */
const Cake: React.FC<PropProps> = () => (
  <Svg w={280} h={240}>
    {[90, 140, 190].map((x) => (
      <g key={x}>
        <rect x={x - 9} y={40} width={18} height={56} rx={4} fill={C.white} {...ink} />
        <path d={`M ${x} 8 Q ${x + 14} 26 ${x} 36 Q ${x - 14} 26 ${x} 8 Z`} fill={C.yellow} {...ink} />
      </g>
    ))}
    <rect x={30} y={96} width={220} height={120} rx={14} fill={C.brain} {...ink} />
    <path d="M 30 140 Q 58 162 85 140 Q 112 162 140 140 Q 168 162 195 140 Q 222 162 250 140" fill="none" {...ink} />
    <line x1={6} y1={226} x2={274} y2={226} {...ink} />
  </Svg>
);

/** Gift box with bow. */
const Gift: React.FC<PropProps> = () => (
  <Svg w={260} h={260}>
    <path d="M 130 70 Q 70 10 60 50 Q 56 80 130 70 Z" fill={C.red} {...ink} />
    <path d="M 130 70 Q 190 10 200 50 Q 204 80 130 70 Z" fill={C.red} {...ink} />
    <rect x={30} y={110} width={200} height={140} rx={8} fill={C.teal} {...ink} />
    <rect x={18} y={70} width={224} height={48} rx={8} fill={C.teal} {...ink} />
    <rect x={112} y={70} width={36} height={180} fill={C.red} {...ink} />
  </Svg>
);

/** Stack of dirty dishes. */
const Dishes: React.FC<PropProps> = () => (
  <Svg w={300} h={200}>
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={150} cy={170 - i * 34} rx={130 - i * 6} ry={24} fill={C.white} {...ink} />
    ))}
    <circle cx={120} cy={66} r={10} fill={C.wood} />
    <circle cx={175} cy={70} r={7} fill={C.green} />
    <circle cx={150} cy={60} r={6} fill={C.wood} />
  </Svg>
);

/** Heavy grey boulder with words on it (rejection sensitivity). */
const Boulder: React.FC<PropProps> = ({ text = "" }) => (
  <Svg w={520} h={400}>
    <path d="M 40 360 Q 6 250 60 150 Q 110 40 250 30 Q 400 24 470 130 Q 520 230 480 360 Z" fill="#A9A39A" {...ink} />
    <path d="M 120 120 Q 150 100 180 108 M 380 250 Q 410 270 430 250" fill="none" {...ink} />
    <BoxText x={70} y={120} w={380} h={200} size={46}>
      {text}
    </BoxText>
  </Svg>
);

/** Wall calendar page; text = big label (e.g. "Anniversary"), variant "same" = identical days grid. */
const Calendar: React.FC<PropProps> = ({ text = "", variant }) => (
  <Svg w={320} h={320}>
    <rect x={10} y={30} width={300} height={280} rx={14} fill={C.white} {...ink} />
    <rect x={10} y={30} width={300} height={70} rx={14} fill={C.red} {...ink} />
    {[90, 230].map((x) => (
      <line key={x} x1={x} y1={6} x2={x} y2={50} {...ink} strokeWidth={12} />
    ))}
    {variant === "same" ? (
      Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={36 + (i % 4) * 66} y={122 + Math.floor(i / 4) * 60} width={50} height={42} rx={6} fill={C.beige} {...ink} strokeWidth={4} />
      ))
    ) : (
      <BoxText x={20} y={110} w={280} h={190} size={44}>
        {text}
      </BoxText>
    )}
  </Svg>
);

/** Lightning bolt (novelty = electricity). */
const Bolt: React.FC<PropProps> = () => (
  <Svg w={200} h={300}>
    <path d="M 120 6 L 20 170 L 92 170 L 70 294 L 184 110 L 108 110 Z" fill={C.yellow} {...ink} />
  </Svg>
);

export const PROPS: Record<string, React.FC<PropProps>> = {
  phone: () => <PhoneProp />,
  note: Note,
  brickWall: BrickWall,
  door: Door,
  clock: Clock,
  laptop: Laptop,
  battery: Battery,
  checkbox: Checkbox,
  bars: Bars,
  pile: Pile,
  card: Card,
  heart: Heart,
  cake: Cake,
  gift: Gift,
  dishes: Dishes,
  boulder: Boulder,
  calendar: Calendar,
  bolt: Bolt,
  ...WORK_PROPS,
  ...FRIEND_PROPS,
  ...OPPOSITE_PROPS,
  ...EXPLAIN_PROPS,
  ...DOLPHIN_PROPS,
  ...NIGHT_PROPS,
  ...MELON_PROPS,
  ...QUEST_PROPS,
};

const SIZES: Record<string, [number, number]> = {
  phone: [180, 300],
  note: [260, 200],
  brickWall: [760, 520],
  door: [240, 400],
  clock: [300, 300],
  laptop: [320, 230],
  battery: [260, 130],
  checkbox: [420, 130],
  bars: [520, 490],
  pile: [300, 240],
  card: [360, 90],
  heart: [240, 220],
  cake: [280, 240],
  gift: [260, 260],
  dishes: [300, 200],
  boulder: [520, 400],
  calendar: [320, 320],
  bolt: [200, 300],
  ...WORK_SIZES,
  ...FRIEND_SIZES,
  ...OPPOSITE_SIZES,
  ...EXPLAIN_SIZES,
  ...DOLPHIN_SIZES,
  ...NIGHT_SIZES,
  ...MELON_SIZES,
  ...QUEST_SIZES,
};

export const propSize = (type: string): [number, number] => SIZES[type] ?? [200, 200];
