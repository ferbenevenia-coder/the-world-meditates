/**
 * Design tokens for The World Meditates.
 *
 * Premium cinematic palette: deep cosmic navy, mystic violet, sacred gold,
 * warm ivory. Dark glassmorphism throughout — no heavy flat color blocks.
 * This single palette is always active; no light/dark toggle.
 */

const colors = {
  light: {
    // Legacy aliases
    text: "#F7F1E3",
    tint: "#D8B86A",

    // Core surfaces
    background: "#060A1F",
    foreground: "#F7F1E3",

    // Cards / elevated surfaces (dark glass panels)
    card: "#151A3D",
    cardForeground: "#F7F1E3",

    // Primary action — sacred gold
    primary: "#D8B86A",
    primaryForeground: "#060A1F",

    // Secondary interactive surfaces
    secondary: "#1A1F4A",
    secondaryForeground: "#F7F1E3",

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: "#151A3D",
    mutedForeground: "#AFA8D8",

    // Accent highlights — mystic violet tint
    accent: "rgba(90, 79, 207, 0.18)",
    accentForeground: "#F7F1E3",

    // Destructive actions
    destructive: "#C45A5A",
    destructiveForeground: "#ffffff",

    // Borders and inputs — soft violet glow
    border: "rgba(90, 79, 207, 0.25)",
    input: "rgba(90, 79, 207, 0.25)",

    // Extended semantic tokens
    deepBlue: "#060A1F",
    deepBlueAlt: "#0E1440",
    gold: "#D8B86A",
    goldSoft: "#EDD8A0",
    violet: "#5A4FCF",
    violetSoft: "#7B72D8",
    sunrise: "#E8A87C",
    sunriseSoft: "#F5D5B8",
    sage: "#7FA898",
    dawnBlue: "#2E4A7A",

    // Glassmorphism — dark violet-tinted glass panels
    glassBorder: "rgba(90, 79, 207, 0.30)",
    glass: "rgba(21, 26, 61, 0.70)",
  },

  radius: 20,
};

export default colors;
