/** Review tool: a grid of frozen frames from a video (spot overlaps / out-of-frame text fast). */
import React from "react";
import { AbsoluteFill, Freeze } from "remotion";
import { BeatsVideo, BeatsVideoProps } from "../beats/BeatsVideo";

export const CS_COLS = 8;
export const CS_ROWS = 3;
export const CS_SCALE = 0.2;
export type ContactSheetProps = BeatsVideoProps & { start: number; step: number };

export const ContactSheet: React.FC<ContactSheetProps> = ({ start, step, ...p }) => (
  <AbsoluteFill style={{ background: "#888", display: "flex", flexWrap: "wrap", flexDirection: "row" }}>
    {Array.from({ length: CS_COLS * CS_ROWS }).map((_, i) => {
      const f = start + i * step;
      return (
        <div key={i} style={{ width: 1080 * CS_SCALE, height: 1920 * CS_SCALE, position: "relative", overflow: "hidden", outline: "1px solid #444" }}>
          <div style={{ width: 1080, height: 1920, transform: `scale(${CS_SCALE})`, transformOrigin: "0 0", position: "absolute" }}>
            <Freeze frame={f}>
              <BeatsVideo {...p} />
            </Freeze>
          </div>
          <div style={{ position: "absolute", left: 4, bottom: 2, font: "bold 16px sans-serif", color: "#00f" }}>{f}</div>
        </div>
      );
    })}
  </AbsoluteFill>
);
