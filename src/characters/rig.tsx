import React from "react";
import { C, STROKE } from "../theme";
import { Arm, ArmSpec, Eyes, Flip, Mouth, ink } from "./parts";
import type { CharacterProps, Pose, Pt } from "./types";

/**
 * Shared humanoid rig for Host / Friend (and later Partner / Boss).
 *
 * Local coordinates, 1 unit = 1 frame pixel:
 *   viewBox 0 0 500 860, centre line x = 250, ground (soles) at y = 840.
 *   Head 30→350 (≈ 40% of body height), torso 330→620, legs 600→790.
 */
export const RIG_W = 500;
export const RIG_H = 860;
export const RIG_GROUND = 840;
const CX = 250;

const SL: Pt = [185, 395];
const SR: Pt = [315, 395];

type PoseSpec = {
  l: ArmSpec;
  r: ArmSpec;
  /** Upper body (head + torso + arms) vertical offset. */
  bodyDy?: number;
  head?: { dx?: number; dy?: number; rot?: number };
  legs?: { l: [Pt, Pt]; r: [Pt, Pt] };
  prop?: "phone" | "desk" | "waveLines";
};

const LEGS_STAND: PoseSpec["legs"] = {
  l: [
    [215, 600],
    [215, 790],
  ],
  r: [
    [285, 600],
    [285, 790],
  ],
};

const ARM_DOWN_L: ArmSpec = { points: [SL, [152, 480], [146, 552]] };
const ARM_DOWN_R: ArmSpec = { points: [SR, [348, 480], [354, 552]] };

export const POSE_TABLE: Record<Pose, PoseSpec> = {
  neutral: { l: ARM_DOWN_L, r: ARM_DOWN_R },
  armsCrossed: {
    l: { points: [SL, [190, 488], [312, 458]] },
    r: { points: [SR, [310, 488], [188, 458]] },
  },
  pointing: { l: ARM_DOWN_L, r: { points: [SR, [388, 350], [428, 270]], finger: true } },
  handOnChin: {
    l: { points: [SL, [205, 505], [330, 492]] },
    r: { points: [SR, [360, 505], [296, 372]] },
    head: { rot: -4 },
  },
  handsOnHead: {
    l: { points: [SL, [100, 335], [112, 165]] },
    r: { points: [SR, [400, 335], [388, 165]] },
  },
  shrug: {
    l: { points: [SL, [112, 455], [74, 378]] },
    r: { points: [SR, [388, 455], [426, 378]] },
    head: { rot: 5 },
  },
  wave: {
    l: ARM_DOWN_L,
    r: { points: [SR, [412, 360], [452, 250]] },
    prop: "waveLines",
  },
  holdPhone: {
    l: ARM_DOWN_L,
    r: { points: [SR, [362, 488], [302, 448]] },
    head: { dy: 6, rot: 4 },
    prop: "phone",
  },
  slumped: {
    l: { points: [SL, [172, 495], [170, 580]] },
    r: { points: [SR, [328, 495], [330, 580]] },
    bodyDy: 24,
    head: { dy: 22, rot: 7 },
  },
  celebrate: {
    l: { points: [SL, [122, 292], [94, 186]] },
    r: { points: [SR, [378, 292], [406, 186]] },
    legs: {
      l: [
        [212, 600],
        [196, 790],
      ],
      r: [
        [288, 600],
        [304, 790],
      ],
    },
  },
  sitDesk: {
    l: { points: [SL, [150, 470], [200, 538]] },
    r: { points: [SR, [350, 470], [300, 538]] },
    bodyDy: 62,
    legs: {
      l: [
        [215, 662],
        [215, 790],
      ],
      r: [
        [285, 662],
        [285, 790],
      ],
    },
    prop: "desk",
  },
  walk: {
    l: { points: [SL, [180, 478], [205, 545]] },
    r: { points: [SR, [352, 470], [380, 530]] },
    legs: {
      l: [
        [218, 600],
        [176, 790],
      ],
      r: [
        [282, 600],
        [326, 790],
      ],
    },
  },
};

/** Straight leg segment drawn as an outlined quad (flat hem, not a rounded tube). */
const Quad: React.FC<{ a: Pt; b: Pt; w: number; fill: string }> = ({ a, b, w, fill }) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const nx = (-(b[1] - a[1]) / len) * (w / 2);
  const ny = ((b[0] - a[0]) / len) * (w / 2);
  const d = `M ${a[0] + nx} ${a[1] + ny} L ${b[0] + nx} ${b[1] + ny} L ${b[0] - nx} ${b[1] - ny} L ${a[0] - nx} ${a[1] - ny} Z`;
  return <path d={d} fill={fill} {...ink} />;
};

const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

const Leg: React.FC<{ hip: Pt; ankle: Pt; side: -1 | 1; pants: string; sock: string; shoe: string }> = ({
  hip,
  ankle,
  side,
  pants,
  sock,
  shoe,
}) => {
  const sockTop = lerp(hip, ankle, 0.82);
  const shoeX = ankle[0] + side * 10;
  return (
    <g>
      <Quad a={sockTop} b={[ankle[0], ankle[1] + 10]} w={46} fill={sock} />
      <Quad a={hip} b={sockTop} w={60} fill={pants} />
      <path
        d={`M ${shoeX - 44} ${RIG_GROUND} L ${shoeX + 44} ${RIG_GROUND} Q ${shoeX + 46} ${ankle[1] - 4} ${shoeX} ${ankle[1] - 2} Q ${shoeX - 46} ${ankle[1] - 4} ${shoeX - 44} ${RIG_GROUND} Z`}
        fill={shoe}
        {...ink}
      />
    </g>
  );
};

export type Look = {
  skin: string;
  top: string;
  pants: string;
  shoe: string;
  socks: [string, string];
  /** Head drawn centred at (250,190); receives the skin colour. */
  head: (skin: string) => React.ReactNode;
  hair: React.ReactNode;
  /** Drawn over the legs, under the torso (skirt / dress hem). */
  skirt?: React.ReactNode;
  /** Torso details drawn over the torso (pocket, collar, hood…). */
  torsoDetails?: React.ReactNode;
  /** Drawn between torso and head (hood/collar around neck). */
  neck?: React.ReactNode;
  /** Eyebrows drawn over the eyes; receives the current eyes so brows follow the expression. */
  brows?: (eyes: CharacterProps["eyes"] & string) => React.ReactNode;
  eyeY?: number;
  eyeGap?: number;
  mouthY?: number;
};

const Desk: React.FC = () => (
  <g>
    <rect x={40} y={640} width={34} height={RIG_H - 640 - 20} fill={C.wood} {...ink} />
    <rect x={426} y={640} width={34} height={RIG_H - 640 - 20} fill={C.wood} {...ink} />
    <rect x={0} y={600} width={500} height={48} rx={6} fill={C.wood} {...ink} />
    {/* mug */}
    <rect x={400} y={540} width={50} height={60} rx={8} fill={C.white} {...ink} />
    <path d="M 450 556 q 22 0 22 18 q 0 18 -22 18" fill="none" {...ink} />
  </g>
);

const Phone: React.FC = () => (
  <g>
    <rect x={262} y={330} width={70} height={118} rx={12} fill={C.screen} {...ink} />
    <rect x={274} y={344} width={46} height={84} rx={4} fill={C.yellow} stroke="none" />
  </g>
);

const WaveLines: React.FC = () => (
  <g fill="none" {...ink}>
    <path d="M 492 222 q 16 28 0 56" />
    <path d="M 518 206 q 24 44 0 88" />
  </g>
);

export const Rig: React.FC<CharacterProps & { look: Look }> = ({
  pose = "neutral",
  eyes = "normal",
  mouth = "closed",
  flip,
  look,
}) => {
  const p = POSE_TABLE[pose];
  const legs = p.legs ?? LEGS_STAND;
  const dy = p.bodyDy ?? 0;
  const h = p.head ?? {};
  const eyeY = look.eyeY ?? 200;
  const eyeGap = look.eyeGap ?? 96;
  const mouthY = look.mouthY ?? 282;

  const torso = <rect x={160} y={330} width={180} height={290} rx={46} fill={look.top} {...ink} />;

  return (
    <svg
      width={RIG_W}
      height={RIG_H}
      viewBox={`0 0 ${RIG_W} ${RIG_H}`}
      style={{ overflow: "visible", display: "block" }}
    >
      <Flip flip={flip} cx={CX}>
        <g strokeWidth={STROKE}>
          {/* legs stay on the ground */}
          <Leg hip={legs.l[0]} ankle={legs.l[1]} side={-1} pants={look.pants} sock={look.socks[0]} shoe={look.shoe} />
          <Leg hip={legs.r[0]} ankle={legs.r[1]} side={1} pants={look.pants} sock={look.socks[1]} shoe={look.shoe} />

          {look.skirt}

          <g transform={`translate(0 ${dy})`}>
            {p.l.back ? <Arm arm={p.l} sleeve={look.top} skin={look.skin} /> : null}
            {p.r.back ? <Arm arm={p.r} sleeve={look.top} skin={look.skin} /> : null}
            {torso}
            {look.torsoDetails}
            {look.neck}
            <g transform={`translate(${h.dx ?? 0} ${h.dy ?? 0}) rotate(${h.rot ?? 0} ${CX} 340)`}>
              {look.head(look.skin)}
              {look.hair}
              <Eyes kind={eyes} cx={CX} cy={eyeY} gap={eyeGap} />
              {look.brows ? look.brows(eyes) : null}
              <Mouth kind={mouth} x={CX} y={mouthY} />
            </g>
          </g>

          {p.prop === "desk" ? <Desk /> : null}

          <g transform={`translate(0 ${dy})`}>
            {p.prop === "phone" ? <Phone /> : null}
            {!p.l.back ? <Arm arm={p.l} sleeve={look.top} skin={look.skin} /> : null}
            {!p.r.back ? <Arm arm={p.r} sleeve={look.top} skin={look.skin} /> : null}
            {p.prop === "waveLines" ? <WaveLines /> : null}
          </g>
        </g>
      </Flip>
    </svg>
  );
};
