export const POSES = [
  "neutral",
  "armsCrossed",
  "pointing",
  "handOnChin",
  "handsOnHead",
  "shrug",
  "wave",
  "holdPhone",
  "slumped",
  "celebrate",
  "sitDesk",
  "walk",
] as const;
export type Pose = (typeof POSES)[number];

export const EYES = ["normal", "spiral", "hearts", "closed", "wide", "teary", "side", "angry"] as const;
export type Eyes = (typeof EYES)[number];

export const MOUTHS = ["closed", "open", "wide", "smile", "frown", "wobbly"] as const;
export type Mouth = (typeof MOUTHS)[number];

export type CharacterProps = {
  pose?: Pose;
  eyes?: Eyes;
  mouth?: Mouth;
  /** Mirror horizontally (character faces the other way). */
  flip?: boolean;
};

export type Pt = [number, number];
