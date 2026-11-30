import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import type { Eyes, Pose } from "../characters";
import {
  DashedLabel,
  GhostTwin,
  Glow,
  GreyOut,
  PopIn,
  SectionHeaders,
  SlideIn,
  SpeechBubble,
  ThoughtBubble,
  usePoseSwap,
  useLipFlapAudio,
  ZoomTo,
} from "../fx";
import { PhoneProp } from "../props/Phone";
import { Character, GROUND_Y, Place, soleOffset } from "../stage/Place";
import { C } from "../theme";

export const FX_DEMO_FRAMES = 420;
const VO = staticFile("task-paralysis/voiceover.mp3");

const HOST_X = 300;
const FRIEND_X = 800;
const HOST_HEAD = { x: HOST_X, y: GROUND_Y - 840 + 190 };

/** Review reel for the fx kit. Every effect appears at least once, in timeline order. */
export const FxDemo: React.FC = () => {
  const hostPose = usePoseSwap<Pose>([
    [0, "neutral"],
    [30, "pointing"],
    [60, "handOnChin"],
    [95, "handsOnHead"],
    [140, "shrug"],
    [180, "neutral"],
    [230, "armsCrossed"],
  ]);
  const hostEyes = usePoseSwap<Eyes>([
    [0, "normal"],
    [30, "wide"],
    [60, "side"],
    [95, "spiral"],
    [140, "normal"],
    [230, "angry"],
    [270, "normal"],
  ]);
  const friendPose = usePoseSwap<Pose>([
    [0, "neutral"],
    [110, "pointing"],
    [180, "armsCrossed"],
  ]);
  const hostMouth = useLipFlapAudio(VO, { active: [[0, 285]] });
  const brainPose = usePoseSwap<Pose>([[0, "wave"], [330, "pointing"], [355, "celebrate"]]);
  const brainMouth = useLipFlapAudio(VO, { active: [[300, FX_DEMO_FRAMES]] });

  const host = <Character id="host" pose={hostPose} eyes={hostEyes} mouth={hostMouth} />;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Audio src={VO} />

      <ZoomTo at={272} focus={HOST_HEAD} scale={1.8} to={{ x: 330, y: 1060 }} outAt={385}>
        {/* Friend */}
        <Place x={FRIEND_X} y={GROUND_Y + soleOffset("friend")}>
          <SlideIn at={14} from="right">
            <GreyOut at={190} until={260}>
              <Character id="friend" pose={friendPose} flip />
            </GreyOut>
          </SlideIn>
        </Place>

        {/* Host, with red/blue twins from 185 */}
        <Place x={HOST_X} y={GROUND_Y + soleOffset("host")}>
          <SlideIn at={4} from="left">
            <GhostTwin at={185} outAt={262} color="red" dx={-60} dy={-24}>
              <GhostTwin at={200} outAt={262} color="blue" dx={60} dy={-24}>
                {host}
              </GhostTwin>
            </GhostTwin>
          </SlideIn>
        </Place>

        {/* Phone with Glow */}
        <Place x={560} y={650} anchor="center">
          <PopIn at={30} outAt={86}>
            <Glow at={34}>
              <PhoneProp />
            </Glow>
          </PopIn>
        </Place>

        <ThoughtBubble at={96} outAt={134} x={330} y={640} tail={{ x: HOST_X, y: 860 }} />
        <SpeechBubble at={110} outAt={176} x={770} y={700} tail={{ x: 790, y: 880 }} text="Just use a planner." maxWidth={440} />
        <DashedLabel at={140} outAt={176} box={{ x: 140, y: 860, w: 320, h: 360 }} label="Busy brain" />
      </ZoomTo>

      {/* Brain pops up in front of the zoomed head */}
      <Place x={800} y={GROUND_Y + soleOffset("brain") - 120}>
        <PopIn at={298} outAt={380}>
          <Character id="brain" pose={brainPose} mouth={brainMouth} flip />
        </PopIn>
      </Place>

      <SectionHeaders
        sections={[
          { start: 0, header: "Meet the {FX} kit", subtitle: "(PopIn · SlideIn · Glow)" },
          { start: 90, header: "Bubbles & {labels}", subtitle: "(ThoughtBubble · SpeechBubble · DashedLabel)" },
          { start: 180, header: "Inner {conflict}", subtitle: "(GhostTwin · GreyOut)" },
          { start: 270, header: "How it {works}:", subtitle: "(ZoomTo · LipFlap)" },
        ]}
      />
    </AbsoluteFill>
  );
};
