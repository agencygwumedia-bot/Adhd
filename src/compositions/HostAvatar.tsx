import React from "react";
import { AbsoluteFill } from "remotion";
import { Host } from "../characters";

/** Standalone Host avatar, transparent background (render with --image-format=png). */
export const HostAvatar: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
    <Host pose="neutral" mouth="smile" />
  </AbsoluteFill>
);
