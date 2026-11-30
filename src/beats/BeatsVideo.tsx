/**
 * Renders a video from videos/<slug>/beats.json + words.json + voiceover.
 * The data is loaded in calculateMetadata (Root.tsx), so editing beats.json and re-rendering is enough.
 */
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EndCard } from "../endcard/EndCard";
import { DashedLabel, GhostTwin, Glow, GreyOut, PopIn, PopOut, SectionHeaders, SlideIn, SlideOut, SoftIn, SoftOut, SpeechBubble, ThoughtBubble } from "../fx";
import { Particles, Stamp } from "../fx/extra";
import { mouthFromWords } from "../fx/LipFlap";
import { PROPS, propSize } from "../props/registry";
import { Character, GROUND_Y, Place, soleOffset } from "../stage/Place";
import { C } from "../theme";
import { ActiveFx, allFx, cameraAt, idsOf, resolveChar, resolveProp, Resolved, speakerAt } from "./resolve";
import type { BeatsFile, CharId, Entrance, VideoData } from "./types";

export type BeatsVideoProps = { slug: string; data?: VideoData };

const clampX = (x: number, m = 190) => Math.max(m, Math.min(1080 - m, x));

/** Head / body boxes in frame px for a character standing at (x, ground). */
export const charBox = (id: CharId, x: number, ground: number, part: "head" | "body" = "head") => {
  if (id === "brain") {
    const top = ground - 540;
    return part === "head" ? { x: x - 145, y: top + 80, w: 290, h: 235 } : { x: x - 150, y: top + 70, w: 300, h: 480 };
  }
  const top = ground - 840;
  return part === "head" ? { x: x - 160, y: top + 18, w: 320, h: 345 } : { x: x - 185, y: top + 10, w: 370, h: 845 };
};

const wrapEnterExit = (r: Resolved<{ id: string }>, el: React.ReactNode, cut: Set<number>) => {
  let out = el;
  if (r.exitAt !== undefined && r.exitKind) {
    const xk = r.exitKind;
    out =
      xk === "pop" ? <PopOut at={r.exitAt}>{out}</PopOut>
      : xk === "fade" || xk === "sink" ? <SoftOut at={r.exitAt} kind={xk}>{out}</SoftOut>
      : xk === "float" || xk === "drop" || xk === "grow" ? <SoftOut at={r.exitAt} kind="fade">{out}</SoftOut>
      : <SlideOut at={r.exitAt} to={xk}>{out}</SlideOut>;
  }
  const k: Entrance | undefined = cut.has(r.enterAt) ? undefined : r.enterKind;
  if (k === "pop") out = <PopIn at={r.enterAt}>{out}</PopIn>;
  else if (k === "float" || k === "drop" || k === "grow" || k === "fade") out = <SoftIn at={r.enterAt} kind={k}>{out}</SoftIn>;
  else if (k === "sink") out = <SoftIn at={r.enterAt} kind="fade">{out}</SoftIn>;
  else if (k) out = <SlideIn at={r.enterAt} from={k}>{out}</SlideIn>;
  return out;
};

const wrapTargetFx = (id: string, fx: ActiveFx[], f: number, el: React.ReactNode) => {
  let out = el;
  for (const a of fx) {
    const s = a.spec;
    if (!("target" in s) || s.target !== id) continue;
    if (f < a.at || f >= a.until + 12) continue;
    if (s.type === "Glow") out = <Glow at={a.at} until={a.until}>{out}</Glow>;
    if (s.type === "GreyOut") out = <GreyOut at={a.at} until={a.until}>{out}</GreyOut>;
    if (s.type === "GhostTwin")
      out = (
        <GhostTwin at={a.at} outAt={a.until} color={s.color} dx={s.dx ?? (s.color === "red" ? -60 : 60)} dy={s.dy ?? -24}>
          {out}
        </GhostTwin>
      );
  }
  return out;
};

export const BeatsVideo: React.FC<BeatsVideoProps> = ({ slug, data }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!data) throw new Error(`No data loaded for ${slug}`);
  const file: BeatsFile = data.beats;
  const durationInFrames = file.durationInFrames;
  const beats = useMemo(() => [...file.beats].sort((a, b) => a.frame - b.frame), [file.beats]);
  const fx = useMemo(() => allFx(beats, file.sections, durationInFrames), [beats, file.sections, durationInFrames]);
  const cuts = useMemo(() => new Set(beats.filter((b) => b.cut).map((b) => b.frame)), [beats]);
  const charIds = useMemo(() => idsOf(beats, "characters") as CharId[], [beats]);
  const propIds = useMemo(() => idsOf(beats, "props"), [beats]);

  const speaker = speakerAt(beats, f);
  const cam = cameraAt(beats, f);

  // Where every character is right now (for bubbles / labels that target them).
  const pos: Record<string, { x: number; ground: number; flip?: boolean }> = {};

  const chars = charIds.map((id) => {
    const r = resolveChar(beats, id, f);
    if (!r) return null;
    const s = r.state;
    const x = r.x ?? 540;
    const ground = s.y ?? GROUND_Y;
    pos[id] = { x, ground, flip: s.flip };
    const mouth = speaker === id ? mouthFromWords(data.words, f, fps, s.mouth ?? "closed") : s.mouth ?? "closed";
    let el: React.ReactNode = <Character id={id} pose={s.pose ?? "neutral"} eyes={s.eyes ?? "normal"} mouth={mouth} flip={s.flip} />;
    el = wrapTargetFx(id, fx, f, el);
    el = wrapEnterExit(r, el, cuts);
    return (
      <Place key={id} x={x} y={ground + soleOffset(id)}>
        {el}
      </Place>
    );
  });

  const props = propIds.map((id) => {
    const r = resolveProp(beats, id, f);
    if (!r) return null;
    const s = r.state;
    const type = s.type ?? id;
    const Comp = PROPS[type];
    if (!Comp) throw new Error(`Unknown prop type "${type}" (id ${id}). See src/props/registry.tsx`);
    pos[id] = { x: r.x ?? 540, ground: s.y ?? 960 };
    let el: React.ReactNode = (
      <div style={{ transform: `scale(${s.scale ?? 1}) rotate(${s.rotate ?? 0}deg)` }}>
        <Comp text={s.text} variant={s.variant} at={r.enterAt} />
      </div>
    );
    el = wrapTargetFx(id, fx, f, el);
    el = wrapEnterExit(r, el, cuts);
    return { back: s.layer === "back", node: (
      <Place key={id} x={r.x ?? 540} y={s.y ?? 960} anchor="center">
        {el}
      </Place>
    ) };
  });

  const propBox = (id: string) => {
    const r = resolveProp(beats, id, f);
    if (!r) return null;
    const [w, h] = propSize(r.state.type ?? id).map((v) => v * (r.state.scale ?? 1));
    return { x: (r.x ?? 540) - w / 2 - 22, y: (r.state.y ?? 960) - h / 2 - 22, w: w + 44, h: h + 44 };
  };

  const overlays = fx.map((a, i) => {
    const s = a.spec;
    if (f < a.at || f >= a.until + 10) return null;
    const key = `fx${i}`;
    switch (s.type) {
      case "DashedLabel": {
        let box = s.box;
        if (!box && s.target) {
          const p = pos[s.target];
          box = (charIds as string[]).includes(s.target) && p ? charBox(s.target as CharId, p.x, p.ground, s.part) : propBox(s.target) ?? undefined;
        }
        if (!box) return null;
        return <DashedLabel key={key} at={a.at} outAt={a.until} box={box} label={s.label} labelAt={s.labelAt} />;
      }
      case "ThoughtBubble":
      case "SpeechBubble": {
        const p = pos[s.target];
        if (!p) return null;
        const hb = charBox(s.target, p.x, p.ground);
        const side = s.side === "left" ? -1 : s.side === "right" ? 1 : p.x < 540 ? 1 : -1;
        if (s.type === "ThoughtBubble")
          return (
            <ThoughtBubble key={key} at={a.at} outAt={a.until} x={clampX(p.x + side * 130)} y={hb.y - 200} tail={{ x: p.x + side * 40, y: hb.y - 6 }}>
              {s.text ?? "?"}
            </ThoughtBubble>
          );
        return (
          <SpeechBubble
            key={key}
            at={a.at}
            outAt={a.until}
            x={clampX(p.x + side * 120, 250)}
            y={hb.y - 150}
            tail={{ x: p.x + side * 70, y: hb.y + 30 }}
            text={s.text}
            maxWidth={460}
          />
        );
      }
      case "Stamp":
        // Auto-fit long words so a stamp never leaves the frame (≈0.75em per glyph, ≤ 900px wide).
        return <Stamp key={key} at={a.at} outAt={a.until} text={s.text} x={s.x} y={s.y} color={s.color} size={s.size ?? Math.min(150, Math.floor(1200 / Math.max(1, s.text.length)))} />;
      case "Particles": {
        const p = pos[s.target];
        if (!p) return null;
        const isChar = (charIds as string[]).includes(s.target);
        const y = isChar ? charBox(s.target as CharId, p.x, p.ground).y + 40 : p.ground - 80;
        return <Particles key={key} at={a.at} outAt={a.until} kind={s.kind} x={p.x} y={y} seed={key} />;
      }
      default:
        return null;
    }
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Sequence durationInFrames={durationInFrames}>
        <Audio src={staticFile(`${slug}/${file.audio ?? "voiceover.mp3"}`)} />
      </Sequence>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.s})` }}>
        {props.map((p) => (p && p.back ? p.node : null))}
        {chars}
        {props.map((p) => (p && !p.back ? p.node : null))}
        {overlays}
      </AbsoluteFill>
      <SectionHeaders sections={file.sections} crossfade={file.headerCrossfade ?? 0} />
      {data.endCard ? (
        <Sequence from={durationInFrames}>
          <EndCard spec={data.endCard} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};

