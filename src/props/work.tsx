/** Work-topic props (ADHD at work). Flat fills, 7px black outlines, centred on (x, y). */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { MALI } from "../font";
import { C, STROKE } from "../theme";
import type { PropProps } from "./registry";

const ink = { stroke: C.ink, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Svg: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {children}
  </svg>
);
const T: React.FC<{ x: number; y: number; size?: number; color?: string; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, size = 40, color = C.ink, anchor = "middle", children }) => (
  <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontFamily={MALI} fontWeight={700} fontSize={size} fill={color}>
    {children}
  </text>
);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Envelope with a red count badge. text = count (counts up from 0 over 20 frames if variant "count"). */
export const Inbox: React.FC<PropProps> = ({ text = "40", variant, at }) => {
  const f = useCurrentFrame();
  const n = parseInt(text, 10) || 0;
  const shown = variant === "count" ? Math.round(interpolate(f - at, [0, 20], [1, n], clamp)) : n;
  return (
    <Svg w={300} h={220}>
      <rect x={10} y={30} width={260} height={180} rx={14} fill={C.white} {...ink} />
      <path d="M 14 40 L 140 130 L 266 40" fill="none" {...ink} />
      <circle cx={262} cy={36} r={36} fill={C.red} {...ink} />
      <T x={262} y={38} size={34} color={C.white}>
        {shown}
      </T>
    </Svg>
  );
};

/** Office printer; variant "fixed" shows a green tick, otherwise a red "!" jam light. */
export const Printer: React.FC<PropProps> = ({ variant }) => (
  <Svg w={300} h={250}>
    <rect x={70} y={10} width={160} height={70} fill={C.white} {...ink} />
    <rect x={10} y={70} width={280} height={130} rx={16} fill={C.beige} {...ink} />
    <rect x={60} y={170} width={180} height={70} fill={C.white} {...ink} />
    <line x1={90} y1={200} x2={210} y2={200} {...ink} strokeWidth={5} />
    <circle cx={248} cy={110} r={18} fill={variant === "fixed" ? C.green : C.red} {...ink} />
  </Svg>
);

/** Folder stack (shared drive). variant "tidy" lines them up with labels. */
export const Folders: React.FC<PropProps> = ({ variant }) => {
  const tidy = variant === "tidy";
  const cols = [C.yellow, C.teal, C.brain, C.beige];
  return (
    <Svg w={340} h={260}>
      {cols.map((c, i) => {
        const x = tidy ? 20 + i * 76 : 30 + ((i * 53) % 120);
        const y = tidy ? 60 : 40 + i * 38;
        const r = tidy ? 0 : [-12, 8, -4, 14][i];
        const w = tidy ? 70 : 200;
        const h = tidy ? 180 : 130;
        return (
          <g key={i} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
            <path d={`M ${x} ${y} L ${x + w * 0.4} ${y} L ${x + w * 0.5} ${y + 18} L ${x + w} ${y + 18} L ${x + w} ${y + h} L ${x} ${y + h} Z`} fill={c} {...ink} />
          </g>
        );
      })}
    </Svg>
  );
};

/** Lightbulb (idea). */
export const Bulb: React.FC<PropProps> = () => (
  <Svg w={200} h={280}>
    <path d="M 100 10 C 40 10 10 56 10 100 C 10 140 40 160 56 190 L 144 190 C 160 160 190 140 190 100 C 190 56 160 10 100 10 Z" fill={C.yellow} {...ink} />
    <rect x={60} y={190} width={80} height={40} rx={6} fill="#A9A39A" {...ink} />
    <rect x={74} y={230} width={52} height={30} rx={10} fill="#A9A39A" {...ink} />
    <path d="M 76 150 L 76 110 L 100 130 L 124 110 L 124 150" fill="none" {...ink} strokeWidth={5} />
  </Svg>
);

/** Red emergency siren light with flash lines. */
export const Siren: React.FC<PropProps> = ({ at }) => {
  const f = useCurrentFrame();
  const on = Math.floor((f - at) / 6) % 2 === 0;
  return (
    <Svg w={300} h={240}>
      {on
        ? [
            [40, 60, 0, 20],
            [260, 60, 300, 20],
            [20, 140, -20, 140],
            [280, 140, 320, 140],
          ].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} {...ink} stroke={C.red} strokeWidth={12} />)
        : null}
      <path d="M 70 190 L 70 110 Q 70 40 150 40 Q 230 40 230 110 L 230 190 Z" fill={on ? C.badRed : C.red} {...ink} />
      <path d="M 110 100 Q 115 76 140 70" fill="none" stroke={C.white} strokeWidth={10} strokeLinecap="round" />
      <rect x={40} y={186} width={220} height={44} rx={10} fill={C.navy} {...ink} />
    </Svg>
  );
};

/** Steep hill with a car on it. variant "fly": no hill, car with speed lines (superpower). */
export const Hill: React.FC<PropProps> = ({ at }) => {
  const f = useCurrentFrame();
  const t = f - at;
  // car creeps up the slope very slowly and slides back a little
  const p = interpolate(t, [0, 40, 50, 80], [0, 0.18, 0.12, 0.22], clamp);
  const x = 140 + p * 500;
  const y = 470 - p * 300;
  return (
    <Svg w={760} h={520}>
      <path d="M 0 510 L 760 160 L 760 510 Z" fill={C.green} {...ink} />
      <g transform={`translate(${x} ${y}) rotate(-24.7)`}>
        <rect x={-110} y={-110} width={220} height={70} rx={16} fill={C.red} {...ink} />
        <path d="M -60 -110 L -40 -160 L 50 -160 L 74 -110 Z" fill={C.white} {...ink} />
        <circle cx={-64} cy={-36} r={28} fill={C.ink} />
        <circle cx={64} cy={-36} r={28} fill={C.ink} />
      </g>
    </Svg>
  );
};

/** Browser window with many tabs. text = number of tabs. */
export const Tabs: React.FC<PropProps> = ({ text = "12" }) => {
  const n = parseInt(text, 10) || 12;
  const tw = 820 / n;
  return (
    <Svg w={860} h={420}>
      <rect x={10} y={40} width={840} height={370} rx={18} fill={C.white} {...ink} />
      {Array.from({ length: n }).map((_, i) => (
        <path
          key={i}
          d={`M ${20 + i * tw} 90 L ${26 + i * tw} 20 L ${14 + (i + 1) * tw} 20 L ${20 + (i + 1) * tw} 90 Z`}
          fill={i === n - 1 ? C.white : [C.yellow, C.brain, C.teal, C.beige][i % 4]}
          {...ink}
          strokeWidth={5}
        />
      ))}
      <line x1={10} y1={90} x2={850} y2={90} {...ink} />
      <T x={430} y={250} size={110} color={C.red}>
        {n} TABS
      </T>
    </Svg>
  );
};

/** Labelled half-done progress bar. text = label, variant = percent (default 50). */
export const Progress: React.FC<PropProps> = ({ text = "Project", variant = "50", at }) => {
  const f = useCurrentFrame();
  const pct = (parseInt(variant, 10) || 50) * interpolate(f - at, [0, 10], [0, 1], { ...clamp });
  return (
    <Svg w={620} h={110}>
      <T x={6} y={26} size={34} anchor="start">
        {text}
      </T>
      <rect x={4} y={56} width={612} height={48} rx={24} fill={C.white} {...ink} />
      {pct > 2 ? <rect x={4} y={56} width={(612 * pct) / 100} height={48} rx={24} fill={C.yellow} {...ink} /> : null}
    </Svg>
  );
};

/** Fuel-style gauge "INTEREST", needle from F toward E. variant "empty" | "full" | "low". */
export const Gauge: React.FC<PropProps> = ({ variant = "low", text = "INTEREST", at }) => {
  const f = useCurrentFrame();
  const target = variant === "full" ? 70 : variant === "empty" ? -75 : -50;
  const from = variant === "full" ? -75 : 60;
  const a = interpolate(f - at, [0, 10], [from, target], clamp);
  return (
    <Svg w={340} h={240}>
      <path d="M 20 200 A 150 150 0 0 1 320 200 Z" fill={C.white} {...ink} />
      <path d="M 40 196 A 130 130 0 0 1 80 110" fill="none" stroke={C.badRed} strokeWidth={14} />
      <path d="M 260 110 A 130 130 0 0 1 300 196" fill="none" stroke={C.green} strokeWidth={14} />
      <T x={70} y={170} size={34}>
        E
      </T>
      <T x={270} y={170} size={34}>
        F
      </T>
      <line x1={170} y1={196} x2={170} y2={80} {...ink} strokeWidth={9} stroke={C.red} transform={`rotate(${a} 170 196)`} />
      <circle cx={170} cy={196} r={14} fill={C.ink} />
      <T x={170} y={226} size={30}>
        {text}
      </T>
    </Svg>
  );
};

export const WORK_PROPS = { inbox: Inbox, printer: Printer, folders: Folders, bulb: Bulb, siren: Siren, hill: Hill, tabs: Tabs, progress: Progress, gauge: Gauge };
export const WORK_SIZES: Record<string, [number, number]> = {
  inbox: [300, 220],
  printer: [300, 250],
  folders: [340, 260],
  bulb: [200, 280],
  siren: [300, 240],
  hill: [760, 520],
  tabs: [860, 420],
  progress: [620, 110],
  gauge: [340, 240],
};
