import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { Circle, Ellipse, G, Line, Path, Svg } from "react-native-svg";

/* ─── Types ───────────────────────────────────────────────── */

type AnimType =
  | "shake"
  | "tremor"
  | "droop"
  | "tension"
  | "compress"
  | "sway"
  | "pulse"
  | "float"
  | "bounce"
  | "heartbeat"
  | "swirl";

type Config = {
  auraColor: string;
  bodyColor: string;
  faceColor: string;
  anim: AnimType;
  draw: (b: string, f: string) => React.ReactNode;
};

/* ─── SVG character drawings (viewBox 0 0 70 70) ─────────── */

function Anxious(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.18" />
      <Ellipse cx="35" cy="39" rx="12.5" ry="13" fill={b} />
      {/* Worried V-brows */}
      <Path d="M 25 28.5 Q 28 26.5 31 28" stroke={f} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <Path d="M 39 28 Q 42 26.5 45 28.5" stroke={f} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Wide darting eyes */}
      <Circle cx="29.5" cy="32.5" r="3" fill="rgba(255,255,255,0.9)" />
      <Circle cx="40.5" cy="32.5" r="3" fill="rgba(255,255,255,0.9)" />
      <Circle cx="30.8" cy="31.5" r="1.5" fill={f} />
      <Circle cx="41.8" cy="31.5" r="1.5" fill={f} />
      <Circle cx="31.3" cy="30.9" r="0.55" fill="rgba(255,255,255,0.75)" />
      <Circle cx="42.3" cy="30.9" r="0.55" fill="rgba(255,255,255,0.75)" />
      {/* Tight worried O-mouth */}
      <Ellipse cx="35" cy="42" rx="2.2" ry="2.8" fill={f} />
      {/* Jagged anxiety lines */}
      <Path d="M 17 29 L 20 32.5 L 17 36" stroke={b} strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M 53 29 L 50 32.5 L 53 36" stroke={b} strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M 28 18 L 30.5 22 L 33 18 L 35.5 22 L 38 18 L 40.5 22" stroke={b} strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

function Stressed(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.18" />
      {/* Squished flat body — wider, shorter */}
      <Ellipse cx="35" cy="41" rx="17" ry="11" fill={b} />
      {/* Heavy diagonal furrowed brows */}
      <Path d="M 22 28.5 L 32 33" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 48 28.5 L 38 33" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Squinting slit eyes */}
      <Path d="M 24.5 36 Q 28 34.5 31.5 36" stroke={f} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <Path d="M 38.5 36 Q 42 34.5 45.5 36" stroke={f} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Wavy grimace mouth */}
      <Path d="M 28 44.5 Q 31 43 34 44.5 Q 37 43 40 44.5 Q 42 43 44 44.5" stroke={f} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Pressure arrows pressing inward */}
      <Path d="M 11 38 L 16.5 38 M 14 35.5 L 16.5 38 L 14 40.5" stroke={b} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M 59 38 L 53.5 38 M 56 35.5 L 53.5 38 L 56 40.5" stroke={b} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Pressure band above */}
      <Path d="M 27 27 Q 35 22 43 27" stroke={b} strokeWidth="1.1" fill="none" strokeLinecap="round" strokeDasharray="2.5 2.5" />
    </G>
  );
}

function Sad(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.18" />
      <Ellipse cx="35" cy="38.5" rx="13.5" ry="15" fill={b} />
      {/* Sad inner-raised brows */}
      <Path d="M 24.5 29 Q 27.5 26.5 30.5 28" stroke={f} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <Path d="M 39.5 28 Q 42.5 26.5 45.5 29" stroke={f} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Sad downward-arc eyes */}
      <Path d="M 25 33 Q 28.5 37 32 33" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Path d="M 38 33 Q 41.5 37 45 33" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Deep frown */}
      <Path d="M 27.5 44.5 Q 35 39 42.5 44.5" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Falling teardrops */}
      <Path d="M 30.5 38.5 Q 29.5 42 30.5 44.5 Q 32.5 42 30.5 38.5 Z" fill="rgba(140,170,230,0.65)" />
      <Path d="M 40 39 Q 39 42.5 40 45 Q 42 42.5 40 39 Z" fill="rgba(140,170,230,0.65)" />
    </G>
  );
}

function Angry(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.20" />
      {/* Taller, stronger body */}
      <Ellipse cx="35" cy="37" rx="14" ry="17" fill={b} />
      {/* Sharp heavy diagonal brows — strong V */}
      <Path d="M 22 26 L 32.5 32" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Path d="M 48 26 L 37.5 32" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* Narrowed intense eyes */}
      <Ellipse cx="28.5" cy="34" rx="2.8" ry="1.8" fill="rgba(255,255,255,0.88)" />
      <Ellipse cx="41.5" cy="34" rx="2.8" ry="1.8" fill="rgba(255,255,255,0.88)" />
      <Circle cx="28.5" cy="34" r="1.3" fill={f} />
      <Circle cx="41.5" cy="34" r="1.3" fill={f} />
      {/* Hard set mouth */}
      <Path d="M 27 45 L 43 45" stroke={f} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Heat wave lines above head */}
      <Path d="M 29 19.5 Q 29.5 15 30 19.5" stroke={b} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <Path d="M 35 17 Q 35.5 12.5 36 17" stroke={b} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <Path d="M 41 19.5 Q 41.5 15 42 19.5" stroke={b} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </G>
  );
}

function Fearful(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.20" />
      {/* Smaller, pulled-inward, hiding posture */}
      <Ellipse cx="35" cy="42" rx="11.5" ry="12" fill={b} />
      {/* Wide terrified eyes */}
      <Circle cx="29" cy="34" r="3.5" fill="rgba(255,255,255,0.95)" />
      <Circle cx="41" cy="34" r="3.5" fill="rgba(255,255,255,0.95)" />
      <Circle cx="30.8" cy="34" r="2" fill={f} />
      <Circle cx="42.8" cy="34" r="2" fill={f} />
      <Circle cx="31.3" cy="33.2" r="0.65" fill="rgba(255,255,255,0.8)" />
      <Circle cx="43.3" cy="33.2" r="0.65" fill="rgba(255,255,255,0.8)" />
      {/* Scared O-mouth */}
      <Ellipse cx="35" cy="46.5" rx="2.5" ry="3" fill={f} />
      {/* Trembling lines on sides */}
      <Path d="M 19 35 Q 18 38 19 41" stroke={b} strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.7" />
      <Path d="M 51 35 Q 52 38 51 41" stroke={b} strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.7" />
      <Path d="M 21 27 Q 20 29.5 21 32" stroke={b} strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.5" />
      <Path d="M 49 27 Q 50 29.5 49 32" stroke={b} strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.5" />
    </G>
  );
}

function Exhausted(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.18" />
      {/* Body leaning / slightly off-centre */}
      <Ellipse cx="34" cy="39.5" rx="13" ry="14" fill={b} />
      {/* Drooping heavy-lid eyes — drooped fills nearly cover pupils */}
      <Circle cx="28.5" cy="32.5" r="2.8" fill="rgba(255,255,255,0.55)" />
      <Circle cx="41.5" cy="32.5" r="2.8" fill="rgba(255,255,255,0.55)" />
      {/* Drooping lids covering most of eyes */}
      <Path d="M 25.5 31 Q 28.5 34 31.5 31 L 31.5 30 Q 28.5 28 25.5 30 Z" fill={f} opacity="0.85" />
      <Path d="M 38.5 31 Q 41.5 34 44.5 31 L 44.5 30 Q 41.5 28 38.5 30 Z" fill={f} opacity="0.85" />
      {/* Small barely-open yawning mouth */}
      <Ellipse cx="34" cy="43.5" rx="2.8" ry="2" fill={f} opacity="0.7" />
      {/* Z's floating up and right */}
      <Path d="M 49 27 L 54 27 L 49 22 L 54 22" stroke={f} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      <Path d="M 53 19 L 57 19 L 53 15 L 57 15" stroke={f} strokeWidth="1.1" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      <Path d="M 47 33 L 50.5 33 L 47 29.5 L 50.5 29.5" stroke={f} strokeWidth="0.9" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
    </G>
  );
}

function Lonely(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.16" />
      {/* Smaller, curled slightly off-center */}
      <Ellipse cx="33" cy="41" rx="11" ry="12" fill={b} />
      {/* Eyes both looking away to the side */}
      <Circle cx="28.5" cy="35" r="2.5" fill="rgba(255,255,255,0.82)" />
      <Circle cx="37.5" cy="35" r="2.5" fill="rgba(255,255,255,0.82)" />
      <Circle cx="27.2" cy="35" r="1.3" fill={f} />
      <Circle cx="36.2" cy="35" r="1.3" fill={f} />
      {/* Neutral quiet mouth */}
      <Path d="M 27.5 43.5 Q 33 45 38.5 43.5" stroke={f} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      {/* Isolation dots — empty space around */}
      <Circle cx="56" cy="26" r="1.3" fill={f} opacity="0.18" />
      <Circle cx="60" cy="40" r="0.9" fill={f} opacity="0.14" />
      <Circle cx="55" cy="53" r="1.1" fill={f} opacity="0.18" />
      <Circle cx="16" cy="22" r="0.9" fill={f} opacity="0.13" />
      <Circle cx="13" cy="38" r="1.1" fill={f} opacity="0.15" />
    </G>
  );
}

function Confused(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.18" />
      <Ellipse cx="35" cy="38" rx="13" ry="14" fill={b} />
      {/* One brow raised, one furrowed */}
      <Path d="M 24 28 Q 27.5 25 31 27.5" stroke={f} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <Path d="M 39 29 Q 42 27 45 28" stroke={f} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Left eye normal, right eye slightly wider */}
      <Circle cx="29" cy="32.5" r="2.5" fill="rgba(255,255,255,0.88)" />
      <Circle cx="41" cy="32" r="3" fill="rgba(255,255,255,0.88)" />
      <Circle cx="29" cy="32.5" r="1.3" fill={f} />
      <Circle cx="41.5" cy="32" r="1.6" fill={f} />
      {/* Uncertain squiggle mouth */}
      <Path d="M 28 43 Q 31.5 40.5 35 43 Q 38.5 45.5 42 43" stroke={f} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Floating question swirls above */}
      <Path d="M 35 17 Q 38 13 36.5 10 Q 35 7 33 9" stroke={b} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <Circle cx="35" cy="20" r="1" fill={b} opacity="0.7" />
      <Path d="M 44 20 Q 47 16 45.5 13 Q 44 10 42 12" stroke={b} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.7" />
      <Circle cx="44" cy="23" r="0.8" fill={b} opacity="0.5" />
      <Circle cx="26" cy="18" r="1.2" fill={b} opacity="0.45" />
    </G>
  );
}

function Grateful(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.22" />
      {/* Open, warm, generous body */}
      <Ellipse cx="35" cy="37" rx="15.5" ry="16" fill={b} />
      {/* Happy closed-crescent eyes */}
      <Path d="M 24.5 31 Q 28.5 27 32.5 31" stroke={f} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <Path d="M 37.5 31 Q 41.5 27 45.5 31" stroke={f} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Warm full smile */}
      <Path d="M 26.5 43 Q 35 50 43.5 43" stroke={f} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Cheek blush */}
      <Ellipse cx="22.5" cy="39" rx="4.5" ry="3" fill="rgba(255,190,120,0.28)" />
      <Ellipse cx="47.5" cy="39" rx="4.5" ry="3" fill="rgba(255,190,120,0.28)" />
      {/* Floating hearts */}
      <Path d="M 14 20 Q 15 17 17.5 20 Q 20 17 21 20 Q 17.5 24.5 14 20 Z" fill={f} opacity="0.7" />
      <Path d="M 50 15 Q 51.5 12 54 15 Q 56.5 12 58 15 Q 54 20 50 15 Z" fill={f} opacity="0.6" />
      <Path d="M 10 37 Q 11 35 12.5 37 Q 14 35 15 37 Q 12.5 40 10 37 Z" fill={f} opacity="0.45" />
      <Circle cx="57" cy="31" r="1.5" fill={f} opacity="0.4" />
      <Circle cx="11" cy="51" r="1.2" fill={f} opacity="0.35" />
    </G>
  );
}

function Love(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.22" />
      {/* Soft full body */}
      <Ellipse cx="35" cy="37" rx="15" ry="15.5" fill={b} />
      {/* Dreamy half-open eyes with soft lids */}
      <Circle cx="28.5" cy="31.5" r="3" fill="rgba(255,255,255,0.85)" />
      <Circle cx="41.5" cy="31.5" r="3" fill="rgba(255,255,255,0.85)" />
      <Circle cx="28.5" cy="31.8" r="1.6" fill={f} />
      <Circle cx="41.5" cy="31.8" r="1.6" fill={f} />
      {/* Soft half-lids — dreamy */}
      <Path d="M 25.5 30.5 Q 28.5 28.5 31.5 30.5" stroke={f} strokeWidth="1.4" fill={b} strokeLinecap="round" />
      <Path d="M 38.5 30.5 Q 41.5 28.5 44.5 30.5" stroke={f} strokeWidth="1.4" fill={b} strokeLinecap="round" />
      {/* Tender smile */}
      <Path d="M 27.5 42.5 Q 35 49 42.5 42.5" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Cheek blush */}
      <Ellipse cx="21" cy="39" rx="5" ry="3" fill="rgba(255,140,180,0.22)" />
      <Ellipse cx="49" cy="39" rx="5" ry="3" fill="rgba(255,140,180,0.22)" />
      {/* Floating hearts of different sizes */}
      <Path d="M 14 23 Q 15 20 17.5 23 Q 20 20 21 23 Q 17.5 27.5 14 23 Z" fill={f} opacity="0.72" />
      <Path d="M 51 19 Q 52 16.5 54 19 Q 56 16.5 57 19 Q 54 23 51 19 Z" fill={f} opacity="0.6" />
      <Path d="M 8 35 Q 9 33 10.5 35 Q 12 33 13 35 Q 10.5 38 8 35 Z" fill={f} opacity="0.4" />
    </G>
  );
}

function Hopeful(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.20" />
      <Ellipse cx="35" cy="38.5" rx="13.5" ry="15" fill={b} />
      {/* Bright eyes looking upward */}
      <Circle cx="28.5" cy="32" r="2.8" fill="rgba(255,255,255,0.92)" />
      <Circle cx="41.5" cy="32" r="2.8" fill="rgba(255,255,255,0.92)" />
      <Circle cx="28.5" cy="30.7" r="1.5" fill={f} />
      <Circle cx="41.5" cy="30.7" r="1.5" fill={f} />
      <Circle cx="29" cy="30.1" r="0.55" fill="rgba(255,255,255,0.8)" />
      <Circle cx="42" cy="30.1" r="0.55" fill="rgba(255,255,255,0.8)" />
      {/* Hopeful upward smile */}
      <Path d="M 29.5 43 Q 35 48 40.5 43" stroke={f} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Rising rays of light above */}
      <Line x1="35" y1="18" x2="35" y2="12.5" stroke={b} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="29.5" y1="20" x2="26.5" y2="14.5" stroke={b} strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
      <Line x1="40.5" y1="20" x2="43.5" y2="14.5" stroke={b} strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
      <Circle cx="35" cy="10.5" r="2.2" fill={b} opacity="0.85" />
      <Circle cx="25.5" cy="13.5" r="1.5" fill={b} opacity="0.6" />
      <Circle cx="44.5" cy="13.5" r="1.5" fill={b} opacity="0.6" />
    </G>
  );
}

function Peaceful(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.20" />
      {/* Centred, balanced, symmetrical */}
      <Ellipse cx="35" cy="37" rx="14" ry="15.5" fill={b} />
      {/* Meditating closed-crescent eyes */}
      <Path d="M 24.5 31 Q 28.5 27 32.5 31" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Path d="M 37.5 31 Q 41.5 27 45.5 31" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Gentle soft smile */}
      <Path d="M 28.5 42.5 Q 35 47.5 41.5 42.5" stroke={f} strokeWidth="1.7" fill="none" strokeLinecap="round" />
      {/* Slow orbiting dots (at frozen moment) */}
      <Circle cx="35" cy="15.5" r="2.2" fill={b} opacity="0.85" />
      <Circle cx="50.5" cy="24" r="1.6" fill={b} opacity="0.65" />
      <Circle cx="56.5" cy="39" r="1.2" fill={b} opacity="0.45" />
      <Circle cx="49.5" cy="53" r="1.4" fill={b} opacity="0.5" />
      <Circle cx="35" cy="58.5" r="1" fill={b} opacity="0.35" />
    </G>
  );
}

function Joyful(b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="33" fill={b} opacity="0.25" />
      {/* Round, bright, bouncy body */}
      <Ellipse cx="35" cy="36" rx="14.5" ry="14.5" fill={b} />
      {/* Big happy arch eyes */}
      <Path d="M 24.5 30 Q 28.5 25 32.5 30" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 37.5 30 Q 41.5 25 45.5 30" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Wide beaming smile */}
      <Path d="M 24 41 Q 35 51 46 41" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Cheek highlights */}
      <Ellipse cx="21" cy="38" rx="4.5" ry="2.8" fill="rgba(255,225,90,0.32)" />
      <Ellipse cx="49" cy="38" rx="4.5" ry="2.8" fill="rgba(255,225,90,0.32)" />
      {/* Radiating sparkle lines */}
      <Line x1="35" y1="14.5" x2="35" y2="10" stroke={b} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="47.5" y1="17.5" x2="51" y2="14" stroke={b} strokeWidth="1.6" strokeLinecap="round" />
      <Line x1="22.5" y1="17.5" x2="19" y2="14" stroke={b} strokeWidth="1.6" strokeLinecap="round" />
      <Line x1="56" y1="30" x2="61" y2="28.5" stroke={b} strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <Line x1="14" y1="30" x2="9" y2="28.5" stroke={b} strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <Circle cx="35" cy="8" r="1.8" fill={b} opacity="0.9" />
    </G>
  );
}

/* ─── Config map ──────────────────────────────────────────── */

const CONFIGS: Record<string, Config> = {
  anxious:   { auraColor: "#7EB8C9", bodyColor: "#A0D0D0", faceColor: "#1E3040", anim: "shake",    draw: Anxious },
  stressed:  { auraColor: "#8A9FB8", bodyColor: "#B0C0D0", faceColor: "#1E2E3E", anim: "compress", draw: Stressed },
  sad:       { auraColor: "#7088B8", bodyColor: "#98ACCC", faceColor: "#1A2840", anim: "droop",    draw: Sad },
  angry:     { auraColor: "#C47850", bodyColor: "#D89870", faceColor: "#2A1008", anim: "tension",  draw: Angry },
  fearful:   { auraColor: "#7860B8", bodyColor: "#9880CC", faceColor: "#180830", anim: "tremor",   draw: Fearful },
  exhausted: { auraColor: "#9880C8", bodyColor: "#B8A8D8", faceColor: "#1A1030", anim: "sway",     draw: Exhausted },
  lonely:    { auraColor: "#6080A8", bodyColor: "#8AA8C8", faceColor: "#102038", anim: "pulse",    draw: Lonely },
  confused:  { auraColor: "#9078B0", bodyColor: "#B098C8", faceColor: "#200840", anim: "swirl",    draw: Confused },
  grateful:  { auraColor: "#D8B860", bodyColor: "#ECD888", faceColor: "#3A2008", anim: "pulse",    draw: Grateful },
  love:      { auraColor: "#C87898", bodyColor: "#E098B8", faceColor: "#300820", anim: "heartbeat",draw: Love },
  hopeful:   { auraColor: "#E8A878", bodyColor: "#F0C898", faceColor: "#301808", anim: "float",    draw: Hopeful },
  peaceful:  { auraColor: "#80A898", bodyColor: "#A0C8B8", faceColor: "#102820", anim: "pulse",    draw: Peaceful },
  joyful:    { auraColor: "#D8C058", bodyColor: "#ECD878", faceColor: "#302000", anim: "bounce",   draw: Joyful },
};

const FALLBACK: Config = CONFIGS.peaceful;

/* ─── Component ───────────────────────────────────────────── */

type Props = {
  emotionId: string;
  size?: number;
  selected?: boolean;
};

export function EmotionAvatar({ emotionId, size = 56, selected = false }: Props) {
  const cfg = CONFIGS[emotionId] ?? FALLBACK;

  const tx  = useSharedValue(0);
  const ty  = useSharedValue(0);
  const sc  = useSharedValue(1);
  const sy  = useSharedValue(1);
  const aOp = useSharedValue(0.3);
  const aSc = useSharedValue(1);

  useEffect(() => {
    tx.value = 0; ty.value = 0; sc.value = 1; sy.value = 1;
    aOp.value = 0.3; aSc.value = 1;

    const ease = Easing.inOut(Easing.sin);
    const easeOut = Easing.out(Easing.cubic);

    // Aura always breathes softly
    aOp.value = withRepeat(withTiming(0.55, { duration: 2800, easing: ease }), -1, true);
    aSc.value = withRepeat(withTiming(1.08, { duration: 2800, easing: ease }), -1, true);

    const anim = cfg.anim;

    if (anim === "shake") {
      tx.value = withRepeat(
        withSequence(
          withTiming(-2.2, { duration: 130 }),
          withTiming(2.2, { duration: 130 }),
          withTiming(-1.5, { duration: 100 }),
          withTiming(1.5, { duration: 100 }),
          withTiming(0, { duration: 200 }),
        ),
        -1, false,
      );
    } else if (anim === "tremor") {
      tx.value = withRepeat(
        withSequence(
          withTiming(-3, { duration: 80 }),
          withTiming(3, { duration: 80 }),
          withTiming(-2, { duration: 70 }),
          withTiming(2, { duration: 70 }),
          withTiming(0, { duration: 250 }),
        ),
        -1, false,
      );
    } else if (anim === "droop") {
      ty.value = withRepeat(withTiming(4, { duration: 3000, easing: ease }), -1, true);
    } else if (anim === "tension") {
      sc.value = withRepeat(
        withSequence(
          withTiming(1.06, { duration: 160, easing: Easing.out(Easing.exp) }),
          withTiming(1.0,  { duration: 500, easing: ease }),
          withTiming(1.04, { duration: 140, easing: Easing.out(Easing.exp) }),
          withTiming(1.0,  { duration: 700, easing: ease }),
        ),
        -1, false,
      );
    } else if (anim === "compress") {
      sy.value = withRepeat(withTiming(0.90, { duration: 2000, easing: ease }), -1, true);
      sc.value = withRepeat(withTiming(1.06, { duration: 2000, easing: ease }), -1, true);
    } else if (anim === "sway") {
      tx.value = withRepeat(withTiming(4, { duration: 3400, easing: ease }), -1, true);
    } else if (anim === "pulse") {
      sc.value = withRepeat(withTiming(1.06, { duration: 2600, easing: ease }), -1, true);
    } else if (anim === "float") {
      ty.value = withRepeat(withTiming(-5, { duration: 2400, easing: ease }), -1, true);
    } else if (anim === "bounce") {
      ty.value = withRepeat(
        withSequence(
          withTiming(-7, { duration: 460, easing: easeOut }),
          withTiming(0,  { duration: 380, easing: Easing.in(Easing.cubic) }),
          withTiming(-3, { duration: 280, easing: easeOut }),
          withTiming(0,  { duration: 240, easing: Easing.in(Easing.cubic) }),
        ),
        -1, false,
      );
    } else if (anim === "heartbeat") {
      sc.value = withRepeat(
        withSequence(
          withTiming(1.08, { duration: 110 }),
          withTiming(1.02, { duration: 100 }),
          withTiming(1.10, { duration: 120 }),
          withTiming(1.0,  { duration: 650 }),
        ),
        -1, false,
      );
    } else if (anim === "swirl") {
      tx.value = withRepeat(
        withSequence(
          withTiming(3,  { duration: 900, easing: ease }),
          withTiming(-3, { duration: 900, easing: ease }),
        ),
        -1, false,
      );
      ty.value = withRepeat(
        withSequence(
          withTiming(-2, { duration: 700, easing: ease }),
          withTiming(2,  { duration: 700, easing: ease }),
        ),
        -1, false,
      );
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emotionId]);

  const motionStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: tx.value },
      { translateY: ty.value },
      { scale: sc.value },
      { scaleY: sy.value },
    ],
  }));

  const auraStyle = useAnimatedStyle(() => ({
    opacity: aOp.value,
    transform: [{ scale: aSc.value }],
  }));

  const pad = Math.round(size * 0.22);
  const outer = size + pad * 2;

  return (
    <View style={[styles.outer, { width: outer, height: outer }]}>
      {/* Glowing aura behind the character */}
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { borderRadius: outer / 2, backgroundColor: cfg.auraColor },
          auraStyle,
        ]}
      />
      {/* Animated character */}
      <Animated.View style={motionStyle}>
        <Svg width={size} height={size} viewBox="0 0 70 70">
          {cfg.draw(cfg.bodyColor, cfg.faceColor)}
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    alignItems: "center",
    justifyContent: "center",
  },
});
