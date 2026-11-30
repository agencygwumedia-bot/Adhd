import React from "react";
import { Boss, Brain, Friend, Host, Partner } from "../characters";
import type { CharacterProps } from "../characters";
import { BRAIN_H } from "../characters/Brain";
import { RIG_GROUND, RIG_H } from "../characters/rig";

export const FRAME_W = 1080;
export const FRAME_H = 1920;
/** Shared ground line: bottom 12% of frame. */
export const GROUND_Y = Math.round(FRAME_H * 0.88);

/**
 * Absolutely positions its child. Default anchor is bottom-centre at (x, y),
 * so `y` is where the child's bottom edge sits.
 */
export const Place: React.FC<{
  x: number;
  y?: number;
  anchor?: "bottom" | "center" | "top";
  z?: number;
  children: React.ReactNode;
}> = ({ x, y = GROUND_Y, anchor = "bottom", z, children }) => {
  const ty = { bottom: "-100%", center: "-50%", top: "0%" }[anchor];
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, ${ty})`, zIndex: z, lineHeight: 0 }}>
      {children}
    </div>
  );
};

export type CharId = "host" | "friend" | "brain" | "boss" | "partner";

/** The character component for an id. */
export const Character: React.FC<CharacterProps & { id: CharId }> = ({ id, ...p }) =>
  id === "host" ? <Host {...p} /> : id === "friend" ? <Friend {...p} /> : id === "boss" ? <Boss {...p} /> : id === "partner" ? <Partner {...p} /> : <Brain {...p} />;

/**
 * Px between a character's svg bottom edge and its soles. Place a character with
 * <Place x={..} y={GROUND_Y + soleOffset(id)}> so the soles land on the ground line.
 */
export const soleOffset = (id: CharId) => (id === "brain" ? BRAIN_H - 540 : RIG_H - RIG_GROUND);
