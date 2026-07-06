/**
 * Design tokens for The World Meditates.
 *
 * Visual identity: cosmic dark sanctuary — deep indigo/navy backgrounds,
 * warm gold light, soft sunrise accents for SOS Calm. The app always
 * presents this single premium palette (no light/dark toggle) since the
 * cosmic aesthetic IS the brand.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: "#F3EFE4",
    tint: "#E8B75D",

    // Core surfaces
    background: "#0A0C24",
    foreground: "#F3EFE4",

    // Cards / elevated surfaces (glass panels)
    card: "#12153B",
    cardForeground: "#F3EFE4",

    // Primary action color — warm gold light
    primary: "#E8B75D",
    primaryForeground: "#141327",

    // Secondary / less-emphasis interactive surfaces
    secondary: "#1B1E48",
    secondaryForeground: "#F3EFE4",

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: "#1B1E48",
    mutedForeground: "#9498C4",

    // Accent highlights (badges, selected items, focus rings)
    accent: "#2A2D63",
    accentForeground: "#F3EFE4",

    // Destructive actions (used sparingly — never for SOS)
    destructive: "#E2685A",
    destructiveForeground: "#ffffff",

    // Borders and input outlines
    border: "rgba(232, 183, 93, 0.18)",
    input: "rgba(232, 183, 93, 0.18)",

    // Extended semantic tokens for this app's identity
    deepBlue: "#0A0C24",
    deepBlueAlt: "#151A45",
    gold: "#E8B75D",
    goldSoft: "#F3D9A4",
    sunrise: "#FFB07A",
    sunriseSoft: "#FFD9B8",
    dawnBlue: "#3E5C8A",
    sage: "#8FBFA0",
    glassBorder: "rgba(243, 239, 228, 0.12)",
    glass: "rgba(255, 255, 255, 0.06)",
  },

  // Border radius (in px). Cards, buttons, inputs, and modals.
  radius: 20,
};

export default colors;
