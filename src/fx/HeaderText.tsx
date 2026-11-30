import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { MALI } from "../font";
import { C } from "../theme";

/** Header top edge sits at 8% of frame height. */
export const HEADER_TOP = Math.round(1920 * 0.08);

/** "Why You {Can't Start} Tasks" → the braced part renders in accent red. */
export const renderKeyword = (text: string) =>
  text.split(/(\{[^}]*\})/g).map((part, i) =>
    part.startsWith("{") ? (
      <span key={i} style={{ color: C.red }}>
        {part.slice(1, -1)}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );

export const HeaderText: React.FC<{ text: string; subtitle?: string; opacity?: number }> = ({ text, subtitle, opacity = 1 }) => (
  <AbsoluteFill style={{ alignItems: "center", pointerEvents: "none", opacity }}>
    <div style={{ position: "absolute", top: HEADER_TOP, width: 960, textAlign: "center", fontFamily: MALI, color: C.ink }}>
      <div style={{ fontWeight: 700, fontSize: 70, lineHeight: 1.12 }}>{renderKeyword(text)}</div>
      {subtitle ? <div style={{ fontWeight: 400, fontSize: 32, color: C.red, marginTop: 10 }}>{subtitle}</div> : null}
    </div>
  </AbsoluteFill>
);

export type Section = { start: number; header?: string; subtitle?: string };

/**
 * Chapter headers. Each section's header holds until the next section starts, then swaps.
 * `crossfade` = 0 for an instant swap (default) or 4 for a short crossfade.
 */
export const SectionHeaders: React.FC<{ sections: Section[]; crossfade?: 0 | 4 }> = ({ sections, crossfade = 0 }) => {
  const f = useCurrentFrame();
  const sorted = [...sections].sort((a, b) => a.start - b.start);
  let idx = -1;
  sorted.forEach((s, i) => {
    if (f >= s.start) idx = i;
  });
  if (idx < 0) return null;
  const cur = sorted[idx];
  const prev = sorted[idx - 1];
  const t = f - cur.start;
  if (crossfade && prev && t < crossfade) {
    const o = interpolate(t, [0, crossfade], [0, 1]);
    return (
      <>
        {prev.header ? <HeaderText text={prev.header} subtitle={prev.subtitle} opacity={1 - o} /> : null}
        {cur.header ? <HeaderText text={cur.header} subtitle={cur.subtitle} opacity={o} /> : null}
      </>
    );
  }
  return cur.header ? <HeaderText text={cur.header} subtitle={cur.subtitle} /> : null;
};
