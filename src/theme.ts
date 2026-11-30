// Single source of truth for colors and line weight. See CLAUDE.md §5.
export const C = {
  bg: "#FBF3E0",
  ink: "#111111",
  skinLight: "#F7C6A0",
  skinMedium: "#C98B5E",
  skinDeep: "#7A4A2E",
  teal: "#2A9D8F",
  beige: "#D9C3A0",
  brain: "#F29BC4",
  red: "#D7263D",
  yellow: "#FFE066",
  green: "#2E8B57",
  badRed: "#E03A3A",
  navy: "#23395B",
  white: "#FFFFFF",
  // Supporting flats (not in the core palette table; used sparingly)
  hairDark: "#2B2530",
  hairBrown: "#6B4226",
  tear: "#8FD3F4",
  wood: "#B07D4F",
  screen: "#23395B",
  brick: "#C4553D",
} as const;

/** Outline width in frame pixels (characters are drawn at 1:1 scale). */
export const STROKE = 7;

export const FONT = "'Mali', 'Comic Neue', 'Trebuchet MS', sans-serif";
