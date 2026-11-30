/**
 * End card (CLAUDE.md §8): book cover (PopIn, hold) → hard cut → profile screen recording
 * with a hand-drawn RedCircle around the pinned post.
 * Missing assets render as clearly-marked placeholders.
 */
import React from "react";
import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { MALI } from "../font";
import { PopIn } from "../fx/motion";
import { C, STROKE } from "../theme";

export type CircleBox = { x: number; y: number; w: number; h: number };

export type EndCardSpec = {
  /** Book cover file in videos/<slug>/ (default book-cover.png). */
  cover?: string;
  /** Frames the cover holds (default 90 = 3 s). */
  coverFrames?: number;
  /** Screen recording in videos/<slug>/ (default profile-recording.mp4). */
  recording?: string;
  /** Frames of recording to show. Default: the recording's length (max 6 s), or 120 for the placeholder. */
  recordingFrames?: number;
  /** Region to circle, in frame px. Default: the first tile of the placeholder grid. */
  circle?: CircleBox;
  /** Frames into the recording before the circle starts drawing (default 20). */
  circleAt?: number;
};

/** Resolved by calculateMetadata (which assets exist, how long things are). */
export type EndCardResolved = Required<Pick<EndCardSpec, "coverFrames" | "recordingFrames" | "circleAt">> & {
  coverSrc: string | null;
  recordingSrc: string | null;
  circle: CircleBox;
};

export const PLACEHOLDER_CIRCLE: CircleBox = { x: 60, y: 760, w: 300, h: 420 };

// ---------------------------------------------------------------- RedCircle

/** Hand-drawn loop around a box: strokes on over 12 frames, overshooting its start a little. */
export const RedCircle: React.FC<{ at: number; box: CircleBox; seed?: number }> = ({ at, box }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f - at, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;
  const rx = box.w / 2 + 40;
  const ry = box.h / 2 + 40;
  // ~1.1 turns with a wobbling radius and slight drift so it reads as hand-drawn.
  const pts: string[] = [];
  const N = 90;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const a = -Math.PI * 0.7 + t * Math.PI * 2 * 1.12;
    const wob = 1 + 0.035 * Math.sin(a * 3 + 1) + 0.04 * t;
    pts.push(`${(cx + Math.cos(a) * rx * wob + t * 14).toFixed(1)},${(cy + Math.sin(a) * ry * wob - t * 10).toFixed(1)}`);
  }
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <polyline
          points={pts.join(" ")}
          fill="none"
          stroke={C.red}
          strokeWidth={STROKE * 1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={`${p} 1`}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- placeholders

const PlaceholderNote: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute",
      bottom: 330,
      left: 0,
      right: 0,
      textAlign: "center",
      fontFamily: MALI,
      fontSize: 34,
      color: C.red,
    }}
  >
    {children}
  </div>
);

const CoverPlaceholder: React.FC = () => (
  <svg width={720} height={1040} viewBox="0 0 720 1040" style={{ display: "block" }}>
    <rect x={20} y={20} width={680} height={1000} rx={18} fill={C.navy} stroke={C.ink} strokeWidth={STROKE} />
    <rect x={20} y={20} width={60} height={1000} fill={C.teal} stroke={C.ink} strokeWidth={STROKE} />
    <text x={390} y={420} textAnchor="middle" fontFamily={MALI} fontWeight={700} fontSize={84} fill={C.bg}>
      YOUR BOOK
    </text>
    <text x={390} y={520} textAnchor="middle" fontFamily={MALI} fontWeight={700} fontSize={84} fill={C.yellow}>
      COVER
    </text>
  </svg>
);

/** Generic profile-grid mock (not any real platform's UI). */
const RecordingPlaceholder: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.white }}>
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <circle cx={200} cy={360} r={110} fill={C.beige} stroke={C.ink} strokeWidth={STROKE} />
      <rect x={360} y={290} width={460} height={44} rx={22} fill="#DDD" />
      <rect x={360} y={370} width={320} height={34} rx={17} fill="#E8E8E8" />
      <rect x={60} y={560} width={960} height={90} rx={20} fill={C.teal} />
      <text x={540} y={618} textAnchor="middle" fontFamily={MALI} fontWeight={700} fontSize={44} fill={C.white}>
        Follow
      </text>
      {Array.from({ length: 9 }).map((_, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 60 + col * 330;
        const y = 760 + row * 450;
        return (
          <g key={i}>
            <rect x={x} y={y} width={300} height={420} rx={10} fill={i === 0 ? C.yellow : "#ECECEC"} />
            {i === 0 ? (
              <text x={x + 150} y={y + 220} textAnchor="middle" fontFamily={MALI} fontWeight={700} fontSize={44} fill={C.ink}>
                Pinned
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- EndCard

export const EndCard: React.FC<{ spec: EndCardResolved }> = ({ spec }) => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <Sequence durationInFrames={spec.coverFrames}>
      <AbsoluteFill style={{ backgroundColor: C.bg, alignItems: "center", justifyContent: "center" }}>
        <PopIn at={0}>
          {spec.coverSrc ? (
            <Img src={spec.coverSrc} style={{ maxWidth: 820, maxHeight: 1240, display: "block", border: `${STROKE}px solid ${C.ink}` }} />
          ) : (
            <CoverPlaceholder />
          )}
        </PopIn>
        {spec.coverSrc ? null : <PlaceholderNote>Placeholder: add book-cover.png</PlaceholderNote>}
      </AbsoluteFill>
    </Sequence>
    <Sequence from={spec.coverFrames} durationInFrames={spec.recordingFrames}>
      {spec.recordingSrc ? (
        <OffthreadVideo src={spec.recordingSrc} muted style={{ width: 1080, height: 1920, objectFit: "cover" }} />
      ) : (
        <>
          <RecordingPlaceholder />
          <PlaceholderNote>Placeholder: add profile-recording.mp4</PlaceholderNote>
        </>
      )}
      <RedCircle at={spec.circleAt} box={spec.circle} />
    </Sequence>
  </AbsoluteFill>
);

/** Work out which assets exist and how long each part runs. Runs in calculateMetadata. */
export const resolveEndCard = async (slug: string, spec: EndCardSpec, fps: number): Promise<EndCardResolved> => {
  const exists = async (f: string) => {
    try {
      const r = await fetch(staticFile(`${slug}/${f}`), { method: "HEAD" });
      return r.ok;
    } catch {
      return false;
    }
  };
  const coverFile = spec.cover ?? "book-cover.png";
  const recFile = spec.recording ?? "profile-recording.mp4";
  const coverSrc = (await exists(coverFile)) ? staticFile(`${slug}/${coverFile}`) : null;
  const recordingSrc = (await exists(recFile)) ? staticFile(`${slug}/${recFile}`) : null;
  let recordingFrames = spec.recordingFrames ?? 120;
  if (recordingSrc && spec.recordingFrames === undefined) {
    const { getVideoMetadata } = await import("@remotion/media-utils");
    const meta = await getVideoMetadata(recordingSrc);
    recordingFrames = Math.min(Math.floor(meta.durationInSeconds * fps), 6 * fps);
  }
  return {
    coverFrames: spec.coverFrames ?? 90,
    recordingFrames,
    circleAt: spec.circleAt ?? 20,
    coverSrc,
    recordingSrc,
    circle: spec.circle ?? PLACEHOLDER_CIRCLE,
  };
};
