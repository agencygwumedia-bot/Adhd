import React from "react";
import { AbsoluteFill } from "remotion";
import { Brain, Friend, Host } from "../characters";
import { C } from "../theme";

/** 1080×1920 scale check: all three characters on the shared ground line (bottom 12%). */
export const GROUND_Y = 1920 * 0.88;

export const Lineup: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <div style={{ position: "absolute", left: 10, top: GROUND_Y - 840 }}>
      <Host pose="pointing" mouth="open" />
    </div>
    <div style={{ position: "absolute", left: 570, top: GROUND_Y - 840 }}>
      <Friend pose="armsCrossed" flip />
    </div>
    <div style={{ position: "absolute", left: 340, top: GROUND_Y - 540 - 760 }}>
      <Brain pose="wave" mouth="smile" />
    </div>
  </AbsoluteFill>
);
