import React from "react";
import { C, STROKE } from "../theme";
import type { Eyes as EyesKind, Mouth as MouthKind, Pt } from "./types";

/** Shared stroke attributes: uniform 7px black, round caps and joins. */
export const ink = {
  stroke: C.ink,
  strokeWidth: STROKE,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const pts = (p: Pt[]) => p.map(([x, y]) => `${x},${y}`).join(" ");

/**
 * A limb: a thick colored polyline with a uniform 7px black outline.
 * Drawn as a black stroke (width + 2*STROKE) under a colored stroke (width).
 */
export const Tube: React.FC<{ points: Pt[]; width: number; fill: string }> = ({ points, width, fill }) => (
  <g>
    <polyline
      points={pts(points)}
      fill="none"
      stroke={C.ink}
      strokeWidth={width + STROKE * 2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polyline
      points={pts(points)}
      fill="none"
      stroke={fill}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

export type ArmSpec = {
  points: Pt[];
  /** Draw an index finger extending past the hand along the last segment. */
  finger?: boolean;
  /** Draw this arm behind the torso. */
  back?: boolean;
};

/** Sleeve tube + mitten hand (+ optional pointing finger). */
export const Arm: React.FC<{ arm: ArmSpec; sleeve: string; skin: string; width?: number; hand?: number }> = ({
  arm,
  sleeve,
  skin,
  width = 42,
  hand = 25,
}) => {
  const p = arm.points;
  const [hx, hy] = p[p.length - 1];
  const [px, py] = p[p.length - 2];
  const len = Math.hypot(hx - px, hy - py) || 1;
  const ux = (hx - px) / len;
  const uy = (hy - py) / len;
  return (
    <g>
      <Tube points={p} width={width} fill={sleeve} />
      {arm.finger ? (
        <Tube
          points={[
            [hx, hy],
            [hx + ux * (hand + 24), hy + uy * (hand + 24)],
          ]}
          width={14}
          fill={skin}
        />
      ) : null}
      <circle cx={hx + ux * 6} cy={hy + uy * 6} r={hand} fill={skin} {...ink} />
    </g>
  );
};

// ---------------------------------------------------------------- Eyes

const heart = (x: number, y: number, s: number) =>
  `M ${x} ${y + s * 0.9}
   C ${x - s * 1.4} ${y - s * 0.1}, ${x - s * 0.9} ${y - s * 1.2}, ${x} ${y - s * 0.45}
   C ${x + s * 0.9} ${y - s * 1.2}, ${x + s * 1.4} ${y - s * 0.1}, ${x} ${y + s * 0.9} Z`;

const spiral = (x: number, y: number, r: number) => {
  let d = `M ${x} ${y}`;
  const turns = 2.25;
  const steps = 40;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    const rr = r * t;
    d += ` L ${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`;
  }
  return d;
};

const OneEye: React.FC<{ kind: EyesKind; x: number; y: number; s: number; side: -1 | 1 }> = ({
  kind,
  x,
  y,
  s,
  side,
}) => {
  switch (kind) {
    case "normal":
      return <circle cx={x} cy={y} r={14 * s} fill={C.ink} />;
    case "wide":
      return (
        <g>
          <circle cx={x} cy={y} r={27 * s} fill={C.white} {...ink} />
          <circle cx={x} cy={y} r={10 * s} fill={C.ink} />
        </g>
      );
    case "closed":
      return <path d={`M ${x - 18 * s} ${y} Q ${x} ${y + 14 * s} ${x + 18 * s} ${y}`} fill="none" {...ink} />;
    case "spiral":
      return <path d={spiral(x, y, 24 * s)} fill="none" {...ink} strokeWidth={5} />;
    case "hearts":
      return <path d={heart(x, y, 22 * s)} fill={C.red} {...ink} />;
    case "teary":
      return (
        <g>
          <circle cx={x} cy={y} r={15 * s} fill={C.ink} />
          <path
            d={`M ${x + side * 4 * s} ${y + 22 * s} q ${-10 * s} ${18 * s} 0 ${26 * s} q ${10 * s} ${-8 * s} 0 ${-26 * s} Z`}
            fill={C.tear}
            {...ink}
            strokeWidth={5}
          />
        </g>
      );
    case "side":
      return (
        <g>
          <path
            d={`M ${x - 24 * s} ${y} Q ${x} ${y - 22 * s} ${x + 24 * s} ${y} Q ${x} ${y + 18 * s} ${x - 24 * s} ${y} Z`}
            fill={C.white}
            {...ink}
          />
          <circle cx={x + 11 * s} cy={y} r={8 * s} fill={C.ink} />
          <line x1={x - 26 * s} y1={y - 6 * s} x2={x + 26 * s} y2={y - 6 * s} {...ink} />
        </g>
      );
    case "angry":
      return (
        <g>
          <circle cx={x} cy={y + 4 * s} r={13 * s} fill={C.ink} />
          <line
            x1={x + side * 24 * s}
            y1={y - 32 * s}
            x2={x - side * 16 * s}
            y2={y - 14 * s}
            {...ink}
          />
        </g>
      );
  }
};

export const Eyes: React.FC<{ kind: EyesKind; cx: number; cy: number; gap: number; s?: number }> = ({
  kind,
  cx,
  cy,
  gap,
  s = 1,
}) => (
  <g>
    <OneEye kind={kind} x={cx - gap / 2} y={cy} s={s} side={-1} />
    <OneEye kind={kind} x={cx + gap / 2} y={cy} s={s} side={1} />
  </g>
);

// ---------------------------------------------------------------- Mouth

export const Mouth: React.FC<{ kind: MouthKind; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => {
  const w = 30 * s;
  switch (kind) {
    case "closed":
      return <path d={`M ${x - w} ${y} Q ${x} ${y + 6 * s} ${x + w} ${y}`} fill="none" {...ink} />;
    case "open":
      return <ellipse cx={x} cy={y + 4 * s} rx={17 * s} ry={13 * s} fill={C.ink} {...ink} />;
    case "wide":
      return (
        <g>
          <path
            d={`M ${x - 38 * s} ${y - 6 * s} L ${x + 38 * s} ${y - 6 * s} Q ${x + 36 * s} ${y + 42 * s} ${x} ${y + 42 * s} Q ${x - 36 * s} ${y + 42 * s} ${x - 38 * s} ${y - 6 * s} Z`}
            fill={C.ink}
            {...ink}
          />
          <path
            d={`M ${x - 18 * s} ${y + 34 * s} Q ${x} ${y + 16 * s} ${x + 18 * s} ${y + 34 * s} Q ${x} ${y + 40 * s} ${x - 18 * s} ${y + 34 * s} Z`}
            fill={C.red}
          />
        </g>
      );
    case "smile":
      return <path d={`M ${x - w * 1.15} ${y - 6 * s} Q ${x} ${y + 30 * s} ${x + w * 1.15} ${y - 6 * s}`} fill="none" {...ink} />;
    case "frown":
      return <path d={`M ${x - w} ${y + 12 * s} Q ${x} ${y - 14 * s} ${x + w} ${y + 12 * s}`} fill="none" {...ink} />;
    case "wobbly":
      return (
        <path
          d={`M ${x - 36 * s} ${y + 4 * s} q ${9 * s} ${-12 * s} ${18 * s} 0 t ${18 * s} 0 t ${18 * s} 0 t ${18 * s} 0`}
          fill="none"
          {...ink}
        />
      );
  }
};

/** Mirror wrapper around a character's own center line. */
export const Flip: React.FC<{ flip?: boolean; cx: number; children: React.ReactNode }> = ({ flip, cx, children }) =>
  flip ? <g transform={`translate(${cx * 2} 0) scale(-1 1)`}>{children}</g> : <>{children}</>;
