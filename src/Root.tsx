import React from "react";
import { Composition } from "remotion";
import { CharacterSheet, SHEET_H, SHEET_W } from "./compositions/CharacterSheet";
import { Lineup } from "./compositions/Lineup";
import { HostAvatar } from "./compositions/HostAvatar";
import { BeatsVideo, BeatsVideoProps } from "./beats/BeatsVideo";
import type { VideoData } from "./beats/types";
import { resolveEndCard } from "./endcard/EndCard";
import { staticFile } from "remotion";
import { FX_DEMO_FRAMES, FxDemo } from "./compositions/FxDemo";
import { ContactSheet, CS_COLS, CS_ROWS, CS_SCALE } from "./compositions/ContactSheet";

const loadData = async (slug: string) => {
  const get = async (f: string) => {
    const res = await fetch(staticFile(`${slug}/${f}`));
    if (!res.ok) throw new Error(`Missing videos/${slug}/${f}`);
    return res.json();
  };
  const data: VideoData = { beats: await get("beats.json"), words: await get("words.json") };
  return data;
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="ContactSheet"
      component={ContactSheet}
      width={1080 * CS_SCALE * CS_COLS}
      height={1920 * CS_SCALE * CS_ROWS}
      fps={30}
      durationInFrames={3000}
      defaultProps={{ slug: "task-paralysis", start: 0, step: 10 }}
      calculateMetadata={async ({ props }) => ({ props: { ...props, data: await loadData(props.slug) } })}
    />
    <Composition id="CharacterSheet" component={CharacterSheet} width={SHEET_W} height={SHEET_H} fps={30} durationInFrames={1} />
    <Composition id="Lineup" component={Lineup} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="HostAvatar" component={HostAvatar} width={1000} height={1720} fps={30} durationInFrames={1} />
    <Composition id="FxDemo" component={FxDemo} width={1080} height={1920} fps={30} durationInFrames={FX_DEMO_FRAMES} />
    <Composition
      id="Video"
      component={BeatsVideo}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={1200}
      defaultProps={{ slug: "task-paralysis" } as BeatsVideoProps}
      calculateMetadata={async ({ props }) => {
        const get = async (f: string) => {
          const res = await fetch(staticFile(`${props.slug}/${f}`));
          if (!res.ok) throw new Error(`Missing videos/${props.slug}/${f}`);
          return res.json();
        };
        const data: VideoData = { beats: await get("beats.json"), words: await get("words.json") };
        const b = data.beats;
        if (b.endCard) data.endCard = await resolveEndCard(props.slug, b.endCard, b.fps);
        const end = data.endCard ? data.endCard.coverFrames + data.endCard.recordingFrames : 0;
        return { durationInFrames: b.durationInFrames + end, fps: b.fps, props: { ...props, data } };
      }}
    />
  </>
);
