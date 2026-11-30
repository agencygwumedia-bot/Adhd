import React from "react";
import { C, STROKE } from "../theme";
import { Arm, ArmSpec, Eyes, Flip, Mouth, Tube, ink } from "./parts";
import type { CharacterProps, Pose, Pt } from "./types";

/**
 * Brain — explains "How it works". Pink cloud body, dot eyes, stick limbs, small red cape.
 * viewBox 0 0 400 560, centre x = 200, ground at y = 540. Same 1:1 pixel scale as the humans.
 */
export const BRAIN_W = 400;
export const BRAIN_H = 560;
const GROUND = 540;
const CX = 200;

const SL: Pt = [74, 248];
const SR: Pt = [326, 248];

type BrainPose = { l: ArmSpec; r: ArmSpec; dy?: number; tilt?: number; legs?: [Pt, Pt, Pt, Pt]; prop?: "phone" | "desk" | "waveLines" };

const DOWN_L: ArmSpec = { points: [SL, [44, 322], [46, 392]] };
const DOWN_R: ArmSpec = { points: [SR, [356, 322], [354, 392]] };

const POSES: Record<Pose, BrainPose> = {
  neutral: { l: DOWN_L, r: DOWN_R },
  armsCrossed: { l: { points: [SL, [118, 330], [262, 300]] }, r: { points: [SR, [282, 330], [138, 300]] } },
  pointing: { l: DOWN_L, r: { points: [SR, [392, 200], [420, 128]], finger: true } },
  handOnChin: { l: { points: [SL, [110, 352], [300, 336]] }, r: { points: [SR, [338, 350], [250, 306]] }, tilt: -4 },
  handsOnHead: { l: { points: [SL, [28, 170], [78, 96]] }, r: { points: [SR, [372, 170], [322, 96]] } },
  shrug: { l: { points: [SL, [24, 296], [2, 226]] }, r: { points: [SR, [376, 296], [398, 226]] }, tilt: 5 },
  wave: { l: DOWN_L, r: { points: [SR, [398, 200], [408, 116]] }, prop: "waveLines" },
  holdPhone: { l: DOWN_L, r: { points: [SR, [352, 372], [282, 382]] }, prop: "phone" },
  slumped: { l: { points: [SL, [70, 330], [72, 404]] }, r: { points: [SR, [330, 330], [328, 404]] }, dy: 22, tilt: 6 },
  celebrate: {
    l: { points: [SL, [26, 170], [24, 88]] },
    r: { points: [SR, [374, 170], [376, 88]] },
    legs: [
      [168, 310],
      [140, 512],
      [232, 310],
      [260, 512],
    ],
  },
  sitDesk: {
    l: { points: [SL, [70, 330], [140, 372]] },
    r: { points: [SR, [330, 330], [260, 372]] },
    dy: 60,
    prop: "desk",
  },
  walk: {
    l: { points: [SL, [80, 330], [116, 384]] },
    r: { points: [SR, [352, 316], [384, 372]] },
    legs: [
      [168, 310],
      [126, 512],
      [232, 310],
      [276, 512],
    ],
  },
};

/** Bumpy cloud outline: arcs between points on an ellipse. */
const cloud = (cx: number, cy: number, rx: number, ry: number, n: number) => {
  const p = (i: number): Pt => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  };
  let d = `M ${p(0)[0].toFixed(1)} ${p(0)[1].toFixed(1)}`;
  for (let i = 1; i <= n; i++) {
    const [x0, y0] = p(i - 1);
    const [x1, y1] = p(i);
    const r = Math.hypot(x1 - x0, y1 - y0) * 0.62;
    d += ` A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d + " Z";
};

const BODY = cloud(CX, 196, 134, 104, 13);

export const Brain: React.FC<CharacterProps> = ({ pose = "neutral", eyes = "normal", mouth = "closed", flip }) => {
  const p = POSES[pose];
  const dy = p.dy ?? 0;
  const legs = p.legs ?? [
    [168, 310],
    [164, 512],
    [232, 310],
    [236, 512],
  ];
  const legTop = (pt: Pt): Pt => [pt[0], pt[1] + dy];
  return (
    <svg width={BRAIN_W} height={BRAIN_H} viewBox={`0 0 ${BRAIN_W} ${BRAIN_H}`} style={{ overflow: "visible", display: "block" }}>
      <Flip flip={flip} cx={CX}>
        <g strokeWidth={STROKE}>
          {/* cape */}
          <g transform={`translate(0 ${dy})`}>
            <path
              d="M 118 250 Q 84 360 62 440 Q 96 424 130 440 Q 165 424 200 440 Q 235 424 270 440 Q 304 424 338 440 Q 316 360 282 250 Z"
              fill={C.red}
              {...ink}
            />
          </g>
          {/* stick legs + feet */}
          {[0, 2].map((i) => (
            <g key={i}>
              <Tube points={[legTop(legs[i]), legs[i + 1]]} width={16} fill={C.brain} />
              <ellipse
                cx={legs[i + 1][0] + (i === 0 ? -14 : 14)}
                cy={GROUND - 14}
                rx={32}
                ry={16}
                fill={C.ink}
                {...ink}
              />
            </g>
          ))}
          <g transform={`translate(0 ${dy}) rotate(${p.tilt ?? 0} ${CX} 300)`}>
            <path d={BODY} fill={C.brain} {...ink} />
            {/* folds — kept clear of the face area */}
            <g fill="none" {...ink}>
              <path d="M 200 96 Q 186 118 200 138 Q 212 156 198 172" />
              <path d="M 98 170 Q 112 140 146 150" />
              <path d="M 302 170 Q 288 140 254 150" />
              <path d="M 126 118 Q 152 114 158 136" />
              <path d="M 274 118 Q 248 114 242 136" />
            </g>
            <Eyes kind={eyes} cx={CX} cy={222} gap={84} s={0.85} />
            <Mouth kind={mouth} x={CX} y={268} s={0.8} />
          </g>
          {p.prop === "desk" ? (
            <g>
              <rect x={30} y={460} width={28} height={64} fill={C.wood} {...ink} />
              <rect x={342} y={460} width={28} height={64} fill={C.wood} {...ink} />
              <rect x={0} y={428} width={400} height={40} rx={6} fill={C.wood} {...ink} />
            </g>
          ) : null}
          <g transform={`translate(0 ${dy})`}>
            {p.prop === "phone" ? (
              <g>
                <rect x={252} y={292} width={58} height={98} rx={10} fill={C.screen} {...ink} />
                <rect x={262} y={304} width={38} height={70} rx={3} fill={C.yellow} />
              </g>
            ) : null}
            <Arm arm={p.l} sleeve={C.brain} skin={C.brain} width={16} hand={17} />
            <Arm arm={p.r} sleeve={C.brain} skin={C.brain} width={16} hand={17} />
            {p.prop === "waveLines" ? (
              <g fill="none" {...ink}>
                <path d="M 446 82 q 16 28 0 56" />
                <path d="M 372 82 q -16 28 0 56" />
              </g>
            ) : null}
          </g>
        </g>
      </Flip>
    </svg>
  );
};
