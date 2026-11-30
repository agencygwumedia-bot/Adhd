import React from "react";
import { AbsoluteFill } from "remotion";
import { Boss, Brain, EYES, Friend, Host, MOUTHS, Partner, POSES } from "../characters";
import type { CharacterProps } from "../characters";
import { C } from "../theme";
import "../font";
import { FONT } from "../theme";

export const SHEET_W = 3200;
export const SHEET_H = 11900;
const COLS = 6;
const CELL_W = SHEET_W / COLS;

const label: React.CSSProperties = {
  fontFamily: FONT,
  fontSize: 40,
  color: C.ink,
  textAlign: "center",
  marginTop: 8,
};

const Title: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 84, color: C.ink, padding: "40px 60px 10px", borderTop: `7px solid ${C.ink}` }}>
    {children}
  </div>
);

const Grid: React.FC<{ cellH: number; Comp: React.FC<CharacterProps> }> = ({ cellH, Comp }) => (
  <div style={{ display: "flex", flexWrap: "wrap" }}>
    {POSES.map((pose) => (
      <div key={pose} style={{ width: CELL_W, height: cellH, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end" }}>
        <Comp pose={pose} />
        <div style={label}>{pose}</div>
      </div>
    ))}
  </div>
);

/** Head close-up: crops the Host to the head region. */
const HeadCrop: React.FC<{ props: CharacterProps; name: string; w: number; Comp?: React.FC<CharacterProps> }> = ({ props, name, w, Comp = Host }) => (
  <div style={{ width: w, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ width: 500, height: 420, overflow: "hidden", transform: "scale(0.75)", transformOrigin: "top center", marginBottom: -100 }}>
      <Comp {...props} />
    </div>
    <div style={label}>{name}</div>
  </div>
);

export const CharacterSheet: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 110, color: C.ink, padding: "50px 60px 20px" }}>
      Character sheet <span style={{ color: C.red }}>v1</span>
      <span style={{ fontWeight: 400, fontSize: 48, marginLeft: 30 }}>(all shown at 1:1 frame scale, default face)</span>
    </div>

    <Title>Host</Title>
    <Grid cellH={1000} Comp={Host} />

    <Title>Friend</Title>
    <Grid cellH={1000} Comp={Friend} />

    <Title>Boss</Title>
    <Grid cellH={1000} Comp={Boss} />

    <Title>Partner</Title>
    <Grid cellH={1000} Comp={Partner} />

    <Title>Brain</Title>
    <Grid cellH={680} Comp={Brain} />

    <Title>Eyes (Host)</Title>
    <div style={{ display: "flex" }}>
      {EYES.map((e) => (
        <HeadCrop key={e} props={{ eyes: e }} name={e} w={SHEET_W / EYES.length} />
      ))}
    </div>

    <Title>Eyes + brows (Partner)</Title>
    <div style={{ display: "flex" }}>
      {EYES.map((e) => (
        <HeadCrop key={e} props={{ eyes: e }} name={e} w={SHEET_W / EYES.length} Comp={Partner} />
      ))}
    </div>

    <Title>Mouths (Host)</Title>
    <div style={{ display: "flex" }}>
      {MOUTHS.map((m) => (
        <HeadCrop key={m} props={{ mouth: m }} name={m} w={SHEET_W / MOUTHS.length} />
      ))}
    </div>
  </AbsoluteFill>
);
