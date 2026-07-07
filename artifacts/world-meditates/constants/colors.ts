/**
 * Design tokens for The World Meditates.
 *
 * Bold cinematic palette: jet black foundation, vivid expressive accents
 * (orange, yellow, aqua, hot pink), warm white typography.
 * High-contrast editorial style — alive, colorful, modern.
 */

const colors = {
  light: {
    text: "#FFFFFF",
    tint: "#FFD21F",

    background: "#050505",
    foreground: "#FFFFFF",

    card: "#141416",
    cardForeground: "#FFFFFF",

    primary: "#FF4E1F",
    primaryForeground: "#FFFFFF",

    secondary: "#0F0F11",
    secondaryForeground: "#FFFFFF",

    muted: "#1A1A1C",
    mutedForeground: "#CFCFCF",

    accent: "rgba(255,78,31,0.15)",
    accentForeground: "#FFFFFF",

    destructive: "#FF5C5C",
    destructiveForeground: "#ffffff",

    border: "rgba(255,255,255,0.12)",
    input: "rgba(255,255,255,0.12)",

    // Core brand vivid palette
    orange: "#FF4E1F",
    yellow: "#FFD21F",
    gold: "#F9B934",
    goldSoft: "#FFE45E",
    aqua: "#21D6C5",
    pink: "#FF4FA3",
    coral: "#FF6B4A",
    cream: "#FFF7E8",

    // Backward-compat aliases (remapped to bold vivid equivalents)
    violet: "#FF4E1F",       // was mystic violet → orange
    violetSoft: "#FFD21F",   // was soft lavender → vivid yellow
    sunrise: "#FF6B4A",      // coral
    sunriseSoft: "#FFB84D",  // warm orange
    sage: "#21D6C5",         // aqua/teal
    dawnBlue: "#FF4FA3",     // pink
    deepBlue: "#050505",
    deepBlueAlt: "#0F0F11",

    glassBorder: "rgba(255,255,255,0.13)",
    glass: "rgba(18,18,20,0.88)",
  },

  radius: 22,
};

export default colors;
