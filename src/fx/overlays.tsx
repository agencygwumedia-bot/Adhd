/**
 * Frame-space overlays: everything here takes coordinates in frame pixels (1080×1920)
 * and renders as a full-frame layer. Put them inside <ZoomTo> if they should zoom with the stage.
 */
import React, { useId } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { MALI } from "../font";
import { C, STROKE } from "../theme";
import { popInAt, popOutAt, T } from "./motion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type P = { x: number; y: number };

const usePop = (at: number, outAt?: number) => {
  const f = useCurrentFrame();
  const visible = f >= at && (outAt === undefined || f < outAt + T.popOut);
  const a = popInAt(f, at);
  const b = outAt !== undefined ? popOutAt(f, outAt) : { scale: 1, opacity: 1 };
  return { visible, scale: a.scale * b.scale, opacity: a.opacity * b.opacity };
};

const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, "");

// ---------------------------------------------------------------- DashedLabel

/**
 * Red dashed box around a region, an arrow from a label above it, and the label text.
 * Box draws on over 8 frames; arrow + label pop in as the box closes.
 */
export const DashedLabel: React.FC<{
  at: number;
  outAt?: number;
  box: { x: number; y: number; w: number; h: number };
  label: string;
  /** Label centre. Defaults to 150px above the box. */
  labelAt?: P;
  fontSize?: number;
}> = ({ at, outAt, box, label, labelAt, fontSize = 46 }) => {
  const f = useCurrentFrame();
  const id = safeId(useId());
  if (f < at || (outAt !== undefined && f >= outAt + T.popOut)) return null;
  const draw = interpolate(f - at, [0, 8], [0, 1], clamp);
  const fade = outAt !== undefined ? popOutAt(f, outAt).opacity : 1;
  const lp = labelAt ?? { x: box.x + box.w / 2, y: box.y - 150 };
  const pop = popInAt(f, at + 6);
  // Arrow from just under the label to just above the box top.
  const a0 = { x: lp.x, y: lp.y + fontSize * 0.75 };
  const a1 = { x: box.x + box.w / 2, y: box.y - 18 };
  const ang = Math.atan2(a1.y - a0.y, a1.x - a0.x);
  const head = (s: number) => `${a1.x + Math.cos(ang + s) * -26},${a1.y + Math.sin(ang + s) * -26}`;
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
        <defs>
          <mask id={`m${id}`}>
            <rect
              x={box.x}
              y={box.y}
              width={box.w}
              height={box.h}
              rx={18}
              fill="none"
              stroke="white"
              strokeWidth={STROKE * 3}
              pathLength={1}
              strokeDasharray={`${draw} 1`}
            />
          </mask>
        </defs>
        <rect
          x={box.x}
          y={box.y}
          width={box.w}
          height={box.h}
          rx={18}
          fill="none"
          stroke={C.red}
          strokeWidth={STROKE}
          strokeDasharray="24 16"
          strokeLinecap="round"
          mask={`url(#m${id})`}
        />
        {draw >= 0.75 ? (
          <g
            opacity={pop.opacity}
            stroke={C.red}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            transform={`translate(${a1.x} ${a1.y}) scale(${pop.scale}) translate(${-a1.x} ${-a1.y})`}
          >
            <line x1={a0.x} y1={a0.y} x2={a1.x} y2={a1.y} />
            <polyline points={`${head(0.5)} ${a1.x},${a1.y} ${head(-0.5)}`} />
          </g>
        ) : null}
      </svg>
      {draw >= 0.75 ? (
        <div
          style={{
            position: "absolute",
            left: lp.x,
            top: lp.y,
            transform: `translate(-50%, -50%) scale(${pop.scale})`,
            opacity: pop.opacity,
            fontFamily: MALI,
            fontWeight: 700,
            fontSize,
            color: C.red,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ThoughtBubble

const cloudPath = (cx: number, cy: number, rx: number, ry: number, n: number) => {
  const p = (i: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  };
  let d = `M ${p(0)[0].toFixed(1)} ${p(0)[1].toFixed(1)}`;
  for (let i = 1; i <= n; i++) {
    const [x0, y0] = p(i - 1);
    const [x1, y1] = p(i);
    const r = Math.hypot(x1 - x0, y1 - y0) * 0.6;
    d += ` A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d + " Z";
};

/** Cloud bubble centred at (x, y) with a trail of dots toward `tail` (usually the top of a head). */
export const ThoughtBubble: React.FC<{
  at: number;
  outAt?: number;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tail: P;
  /** Icon / text inside. Strings render big in Mali bold ("?" by default). */
  children?: React.ReactNode;
}> = ({ at, outAt, x, y, w = 340, h = 240, tail, children = "?" }) => {
  const pop = usePop(at, outAt);
  if (!pop.visible) return null;
  const dots = [0.78, 0.55, 0.33].map((t, i) => ({
    x: tail.x + (x - tail.x) * t * 0.85,
    y: tail.y + (y + h / 2 - tail.y) * t,
    r: [11, 16, 22][i],
  }));
  return (
    <AbsoluteFill style={{ transformOrigin: `${tail.x}px ${tail.y}px`, transform: `scale(${pop.scale})`, opacity: pop.opacity }}>
      <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={C.white} stroke={C.ink} strokeWidth={STROKE} />
        ))}
        <path d={cloudPath(x, y, w / 2 - 22, h / 2 - 22, 11)} fill={C.white} stroke={C.ink} strokeWidth={STROKE} strokeLinejoin="round" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: "translate(-50%, -50%)",
          fontFamily: MALI,
          fontWeight: 700,
          fontSize: 120,
          lineHeight: 1,
          color: C.ink,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SpeechBubble

/** Rectangle bubble centred at (x, y) with a tail to `tail`. Text appears whole (no typing). */
export const SpeechBubble: React.FC<{
  at: number;
  outAt?: number;
  x: number;
  y: number;
  tail: P;
  text: React.ReactNode;
  maxWidth?: number;
  fontSize?: number;
}> = ({ at, outAt, x, y, tail, text, maxWidth = 620, fontSize = 40 }) => {
  const pop = usePop(at, outAt);
  if (!pop.visible) return null;
  const B = 4; // bubble outline per CLAUDE.md §5
  const ang = Math.atan2(tail.y - y, tail.x - x);
  const nx = -Math.sin(ang);
  const ny = Math.cos(ang);
  const tri = (hw: number, back: number) =>
    `${x + nx * hw},${y + ny * hw} ${tail.x - Math.cos(ang) * back},${tail.y - Math.sin(ang) * back} ${x - nx * hw},${y - ny * hw}`;
  const boxStyle: React.CSSProperties = {
    position: "absolute",
    left: x,
    top: y,
    transform: "translate(-50%, -50%)",
    maxWidth,
    width: "max-content",
    padding: "22px 30px",
    background: C.white,
    border: `${B}px solid ${C.ink}`,
    borderRadius: 14,
    fontFamily: MALI,
    fontSize,
    lineHeight: 1.25,
    color: C.ink,
    textAlign: "center",
  };
  return (
    <AbsoluteFill style={{ transformOrigin: `${tail.x}px ${tail.y}px`, transform: `scale(${pop.scale})`, opacity: pop.opacity }}>
      <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
        <polygon points={tri(26, 0)} fill={C.white} stroke={C.ink} strokeWidth={B} strokeLinejoin="round" />
      </svg>
      {/* box (border + fill), then the wedge over the border join, then the text on top */}
      <div style={{ ...boxStyle, color: "transparent" }}>{text}</div>
      <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
        <polygon points={tri(26 - B * 1.2, B * 3)} fill={C.white} />
      </svg>
      <div style={{ ...boxStyle, background: "transparent", borderColor: "transparent" }}>{text}</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- GhostTwin

const GHOST = { red: C.red, blue: "#3A7BD5" } as const;

/**
 * Renders a tinted duplicate of its child behind it, offset by (dx, dy), popping in at `at`.
 * Red = impulse, blue = intention. Nest two for a red/blue pair.
 */
export const GhostTwin: React.FC<{
  at: number;
  outAt?: number;
  color: keyof typeof GHOST;
  dx?: number;
  dy?: number;
  /** Show the original too (default). Set false to show only the tinted copy. */
  keepOriginal?: boolean;
  children: React.ReactNode;
}> = ({ at, outAt, color, dx = 45, dy = 0, keepOriginal = true, children }) => {
  const pop = usePop(at, outAt);
  const fid = `ghost-${color}`;
  return (
    <div style={{ display: "inline-block", position: "relative" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={fid} colorInterpolationFilters="sRGB">
          <feFlood floodColor={GHOST[color]} floodOpacity={0.6} result="c" />
          <feComposite in="c" in2="SourceAlpha" operator="in" result="tint" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="tint" />
          </feMerge>
        </filter>
      </svg>
      {pop.visible ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(${dx}px, ${dy}px) scale(${pop.scale})`,
            opacity: pop.opacity,
            filter: `url(#${fid})`,
          }}
        >
          {children}
        </div>
      ) : null}
      <div style={{ position: "relative", visibility: keepOriginal ? "visible" : "hidden" }}>{children}</div>
    </div>
  );
};
