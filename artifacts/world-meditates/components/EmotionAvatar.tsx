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
  | "shake" | "tremor" | "droop" | "tension" | "compress"
  | "sway"  | "pulse"  | "float" | "bounce"  | "heartbeat" | "swirl";

type Config = {
  vividColor: string;
  anim: AnimType;
  draw: (v: string, b: string, f: string) => React.ReactNode;
};

/* ─── SVG character drawings — bold illustrated cartoon style
       v = vivid bg color  b = body fill (#fff)  f = face/outline (#0a0a0a)
       viewBox 0 0 70 70 ─────────────────────────────────── */

function Anxious(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Hunched tense body */}
      <Ellipse cx="35" cy="40" rx="13" ry="14" fill={b} stroke={f} strokeWidth="2.8" />
      {/* V-brows — worried */}
      <Path d="M 22.5 27.5 Q 26 25 29.5 27" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Path d="M 40.5 27 Q 44 25 47.5 27.5" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* Wide panicked eyes */}
      <Circle cx="28" cy="32.5" r="4.2" fill={b} stroke={f} strokeWidth="2.2" />
      <Circle cx="42" cy="32.5" r="4.2" fill={b} stroke={f} strokeWidth="2.2" />
      <Circle cx="29.8" cy="31.5" r="2.2" fill={f} />
      <Circle cx="43.8" cy="31.5" r="2.2" fill={f} />
      <Circle cx="30.6" cy="30.7" r="0.8" fill={b} />
      <Circle cx="44.6" cy="30.7" r="0.8" fill={b} />
      {/* Tiny O-mouth */}
      <Ellipse cx="35" cy="44" rx="2.8" ry="3.2" fill={f} />
      {/* Jitter zigzag lines */}
      <Path d="M 13 27 L 17.5 31.5 L 13 36" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M 57 27 L 52.5 31.5 L 57 36" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M 26 15 L 29 20 L 32 15 L 35 20 L 38 15 L 41 20" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

function Stressed(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Squished flat body under pressure */}
      <Ellipse cx="35" cy="41" rx="18.5" ry="10.5" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Heavy diagonal furrowed brows */}
      <Path d="M 19.5 26 L 33 33" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <Path d="M 50.5 26 L 37 33" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* Squinting slit eyes */}
      <Path d="M 22.5 36 Q 27.5 34 32.5 36" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 37.5 36 Q 42.5 34 47.5 36" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Grimace wavy mouth */}
      <Path d="M 24.5 44.5 Q 28 42.5 31.5 44.5 Q 35 42 38.5 44.5 Q 42 42.5 45.5 44.5" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Inward pressure arrows */}
      <Path d="M 7.5 38 L 14.5 38 M 12 35 L 14.5 38 L 12 41" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M 62.5 38 L 55.5 38 M 58 35 L 55.5 38 L 58 41" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Pressure band above head */}
      <Path d="M 26 26 Q 35 21 44 26" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="3 3" />
    </G>
  );
}

function Sad(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="39" rx="14.5" ry="16" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Sad inner-raised brows */}
      <Path d="M 23 29 Q 27 26.5 31 28.5" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Path d="M 39 28.5 Q 43 26.5 47 29" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* Drooping sad eyes */}
      <Path d="M 23 33 Q 28 38 33 33" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Path d="M 37 33 Q 42 38 47 33" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Deep frown */}
      <Path d="M 26 45 Q 35 38.5 44 45" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Teardrops */}
      <Path d="M 29.5 38.5 Q 27.5 43.5 29.5 47 Q 32.5 43.5 29.5 38.5 Z" fill={v} stroke={f} strokeWidth="1.8" />
      <Path d="M 40.5 38.5 Q 38.5 43.5 40.5 47 Q 43.5 43.5 40.5 38.5 Z" fill={v} stroke={f} strokeWidth="1.8" />
    </G>
  );
}

function Angry(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Strong taller body */}
      <Ellipse cx="35" cy="37" rx="15" ry="18" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Sharp heavy V-brows */}
      <Path d="M 19 25 L 33.5 32.5" stroke={f} strokeWidth="4" fill="none" strokeLinecap="round" />
      <Path d="M 51 25 L 36.5 32.5" stroke={f} strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Narrowed intense eyes */}
      <Ellipse cx="27.5" cy="35" rx="3.5" ry="2.2" fill={f} />
      <Ellipse cx="42.5" cy="35" rx="3.5" ry="2.2" fill={f} />
      {/* Hard set mouth line */}
      <Path d="M 25 47 L 45 47" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* Heat waves above */}
      <Path d="M 28 19 Q 28.7 14 29.5 19" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 35 17 Q 35.7 12 36.5 17" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 42 19 Q 42.7 14 43.5 19" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </G>
  );
}

function Fearful(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Small crouched hiding body */}
      <Ellipse cx="35" cy="43" rx="12" ry="12.5" fill={b} stroke={f} strokeWidth="2.8" />
      {/* HUGE terrified eyes */}
      <Circle cx="28" cy="33.5" r="5" fill={b} stroke={f} strokeWidth="2.5" />
      <Circle cx="42" cy="33.5" r="5" fill={b} stroke={f} strokeWidth="2.5" />
      <Circle cx="30.2" cy="33.5" r="2.8" fill={f} />
      <Circle cx="44.2" cy="33.5" r="2.8" fill={f} />
      <Circle cx="31" cy="32.5" r="1" fill={b} />
      <Circle cx="45" cy="32.5" r="1" fill={b} />
      {/* Small O-mouth */}
      <Ellipse cx="35" cy="47.5" rx="2.8" ry="3.5" fill={f} />
      {/* Trembling lines */}
      <Path d="M 15 32 Q 14 35.5 15 39" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 55 32 Q 56 35.5 55 39" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 17 23 Q 16 26.5 17 30" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Path d="M 53 23 Q 54 26.5 53 30" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
    </G>
  );
}

function Exhausted(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Drooping leaning body */}
      <Ellipse cx="34" cy="40" rx="13.5" ry="15" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Heavy droopy eyelids nearly shut */}
      <Circle cx="28" cy="32.5" r="3.5" fill={b} stroke={f} strokeWidth="1.8" />
      <Circle cx="42" cy="32.5" r="3.5" fill={b} stroke={f} strokeWidth="1.8" />
      {/* Droopy lids covering most of each eye */}
      <Path d="M 24.5 31 Q 28 35 31.5 31 L 31.5 29.5 Q 28 27 24.5 29.5 Z" fill={v} stroke={f} strokeWidth="2" />
      <Path d="M 38.5 31 Q 42 35 45.5 31 L 45.5 29.5 Q 42 27 38.5 29.5 Z" fill={v} stroke={f} strokeWidth="2" />
      {/* Yawn mouth */}
      <Ellipse cx="34" cy="45" rx="4" ry="3" fill={f} />
      {/* Floating Z letters */}
      <Path d="M 48 24 L 55 24 L 48 17.5 L 55 17.5" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M 53 14.5 L 59 14.5 L 53 9 L 59 9" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

function Lonely(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Small body looking away */}
      <Ellipse cx="33" cy="42" rx="12" ry="13" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Both eyes looking to same side (away) */}
      <Circle cx="27.5" cy="36" r="3.2" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="37.5" cy="36" r="3.2" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="26" cy="36" r="1.8" fill={f} />
      <Circle cx="36" cy="36" r="1.8" fill={f} />
      {/* Quiet neutral mouth */}
      <Path d="M 26.5 46 Q 33 47.5 39.5 46" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Floating stars in empty space */}
      <Line x1="56" y1="18" x2="56" y2="22" stroke={f} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <Line x1="54" y1="20" x2="58" y2="20" stroke={f} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <Line x1="61" y1="33" x2="61" y2="36" stroke={f} strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <Line x1="59.5" y1="34.5" x2="62.5" y2="34.5" stroke={f} strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <Line x1="57" y1="50" x2="57" y2="53" stroke={f} strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <Line x1="55.5" y1="51.5" x2="58.5" y2="51.5" stroke={f} strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </G>
  );
}

function Confused(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="39" rx="14" ry="15" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Asymmetric brows: one raised, one furrowed */}
      <Path d="M 22.5 27 Q 26.5 24 30.5 26.5" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Path d="M 39.5 29.5 Q 43 27.5 46.5 29.5" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* One eye small, one big (confused asymmetry) */}
      <Circle cx="28" cy="33" r="3" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="28" cy="33" r="1.6" fill={f} />
      <Circle cx="43" cy="32.5" r="4.5" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="44" cy="32.5" r="2.5" fill={f} />
      {/* Squiggle uncertain mouth */}
      <Path d="M 26 44 Q 30 41.5 34 44 Q 38 46.5 42 44" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* Question marks */}
      <Path d="M 33.5 16 Q 37 12 35.5 9 Q 34 6.5 31.5 8.5" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Circle cx="33.5" cy="19.5" r="2" fill={f} />
      <Path d="M 44 20 Q 47.5 16 46 13 Q 44.5 10.5 42 12.5" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Circle cx="44" cy="23" r="1.4" fill={f} />
    </G>
  );
}

function Grateful(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Open generous body */}
      <Ellipse cx="35" cy="37.5" rx="16.5" ry="17" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Happy closed-crescent eyes (big) */}
      <Path d="M 22.5 30 Q 28 25 33.5 30" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <Path d="M 36.5 30 Q 42 25 47.5 30" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      {/* Big warm smile */}
      <Path d="M 24 44 Q 35 53 46 44" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      {/* Cheek blush circles */}
      <Circle cx="19" cy="41" r="4.5" fill="#FF9933" opacity="0.4" />
      <Circle cx="51" cy="41" r="4.5" fill="#FF9933" opacity="0.4" />
      {/* Floating hearts */}
      <Path d="M 10 20 Q 11.5 17 14 20 Q 16.5 17 18 20 Q 14 25.5 10 20 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.5" />
      <Path d="M 52 14 Q 54 11 56.5 14 Q 59 11 61 14 Q 56.5 20 52 14 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.5" />
      <Path d="M 7 35 Q 8.5 33 10 35 Q 11.5 33 13 35 Q 10 38.5 7 35 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.2" />
    </G>
  );
}

function Love(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Soft round full body */}
      <Ellipse cx="35" cy="37" rx="16" ry="16.5" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Dreamy half-open eyes with soft upper lids */}
      <Circle cx="28" cy="32" r="3.5" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="42" cy="32" r="3.5" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="28" cy="32.5" r="2" fill={f} />
      <Circle cx="42" cy="32.5" r="2" fill={f} />
      {/* Dreamy half-lids */}
      <Path d="M 24.5 31 Q 28 29 31.5 31" stroke={f} strokeWidth="2.2" fill={b} strokeLinecap="round" />
      <Path d="M 38.5 31 Q 42 29 45.5 31" stroke={f} strokeWidth="2.2" fill={b} strokeLinecap="round" />
      {/* Tender smile */}
      <Path d="M 26 43 Q 35 51 44 43" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Cheek blush */}
      <Ellipse cx="19.5" cy="40" rx="5.5" ry="3.5" fill="rgba(255,80,120,0.35)" />
      <Ellipse cx="50.5" cy="40" rx="5.5" ry="3.5" fill="rgba(255,80,120,0.35)" />
      {/* Floating hearts */}
      <Path d="M 10 22 Q 12 19 14.5 22 Q 17 19 19 22 Q 14.5 27.5 10 22 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.5" />
      <Path d="M 51 17 Q 53 14 55.5 17 Q 58 14 60 17 Q 55.5 22.5 51 17 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.5" />
      <Path d="M 7 37 Q 8.5 35 10 37 Q 11.5 35 13 37 Q 10 40.5 7 37 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.2" />
    </G>
  );
}

function Hopeful(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="39.5" rx="14.5" ry="16" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Bright eyes looking upward */}
      <Circle cx="28" cy="33" r="3.5" fill={b} stroke={f} strokeWidth="2.2" />
      <Circle cx="42" cy="33" r="3.5" fill={b} stroke={f} strokeWidth="2.2" />
      <Circle cx="28" cy="31.4" r="2" fill={f} />
      <Circle cx="42" cy="31.4" r="2" fill={f} />
      <Circle cx="28.8" cy="30.8" r="0.75" fill={b} />
      <Circle cx="42.8" cy="30.8" r="0.75" fill={b} />
      {/* Hopeful small smile */}
      <Path d="M 28.5 44.5 Q 35 50 41.5 44.5" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Rising rays of light above */}
      <Line x1="35" y1="17" x2="35" y2="11" stroke={f} strokeWidth="3" strokeLinecap="round" />
      <Line x1="28.5" y1="19.5" x2="24.5" y2="13.5" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
      <Line x1="41.5" y1="19.5" x2="45.5" y2="13.5" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
      <Line x1="23" y1="23" x2="18" y2="18.5" stroke={f} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <Line x1="47" y1="23" x2="52" y2="18.5" stroke={f} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </G>
  );
}

function Peaceful(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="37" rx="15" ry="16.5" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Meditating closed-crescent eyes */}
      <Path d="M 22.5 31 Q 28 26 33.5 31" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <Path d="M 36.5 31 Q 42 26 47.5 31" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      {/* Gentle slight smile */}
      <Path d="M 27 43.5 Q 35 49.5 43 43.5" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Orbiting dots */}
      <Circle cx="35" cy="13.5" r="3" fill={f} />
      <Circle cx="53" cy="23" r="2.5" fill={f} />
      <Circle cx="59" cy="38" r="1.8" fill={f} />
      {/* Sparkle plus */}
      <Line x1="16" y1="18" x2="16" y2="24" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
      <Line x1="13" y1="21" x2="19" y2="21" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
    </G>
  );
}

function Joyful(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Round bouncy body */}
      <Ellipse cx="35" cy="36" rx="15.5" ry="15.5" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Giant happy arch eyes */}
      <Path d="M 22.5 29.5 Q 28 23.5 33.5 29.5" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <Path d="M 36.5 29.5 Q 42 23.5 47.5 29.5" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* Wide beaming smile */}
      <Path d="M 22 41 Q 35 53 48 41" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* Cheek golden circles */}
      <Circle cx="19.5" cy="39" r="5" fill="#FF9933" opacity="0.5" />
      <Circle cx="50.5" cy="39" r="5" fill="#FF9933" opacity="0.5" />
      {/* Sparkle rays radiating */}
      <Line x1="35" y1="12.5" x2="35" y2="7.5" stroke={f} strokeWidth="3" strokeLinecap="round" />
      <Line x1="47.5" y1="16" x2="51.5" y2="12" stroke={f} strokeWidth="3" strokeLinecap="round" />
      <Line x1="22.5" y1="16" x2="18.5" y2="12" stroke={f} strokeWidth="3" strokeLinecap="round" />
      <Line x1="58" y1="28" x2="63" y2="26.5" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
      <Line x1="12" y1="28" x2="7" y2="26.5" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
      <Circle cx="35" cy="5.5" r="2.5" fill={f} />
    </G>
  );
}

/* ─── Config map ──────────────────────────────────────────── */

const CONFIGS: Record<string, Config> = {
  anxious:   { vividColor: "#6EE7F9", anim: "shake",     draw: Anxious },
  stressed:  { vividColor: "#FFB84D", anim: "compress",  draw: Stressed },
  sad:       { vividColor: "#6FA8FF", anim: "droop",     draw: Sad },
  angry:     { vividColor: "#FF5C5C", anim: "tension",   draw: Angry },
  fearful:   { vividColor: "#9B7CFF", anim: "tremor",    draw: Fearful },
  exhausted: { vividColor: "#B8A8E0", anim: "sway",      draw: Exhausted },
  lonely:    { vividColor: "#5D8CFF", anim: "pulse",     draw: Lonely },
  confused:  { vividColor: "#C084FC", anim: "swirl",     draw: Confused },
  grateful:  { vividColor: "#FFD166", anim: "pulse",     draw: Grateful },
  love:      { vividColor: "#FF7AB6", anim: "heartbeat", draw: Love },
  hopeful:   { vividColor: "#FFB703", anim: "float",     draw: Hopeful },
  peaceful:  { vividColor: "#64D6A2", anim: "pulse",     draw: Peaceful },
  joyful:    { vividColor: "#FFE45E", anim: "bounce",    draw: Joyful },
};

const FALLBACK = CONFIGS.peaceful;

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
  const aOp = useSharedValue(0.45);
  const aSc = useSharedValue(1);

  useEffect(() => {
    tx.value = 0; ty.value = 0; sc.value = 1; sy.value = 1;
    aOp.value = 0.45; aSc.value = 1;

    const ease    = Easing.inOut(Easing.sin);
    const easeOut = Easing.out(Easing.cubic);

    aOp.value = withRepeat(withTiming(0.72, { duration: 2600, easing: ease }), -1, true);
    aSc.value = withRepeat(withTiming(1.10, { duration: 2600, easing: ease }), -1, true);

    const anim = cfg.anim;

    if (anim === "shake") {
      tx.value = withRepeat(
        withSequence(
          withTiming(-2.5, { duration: 120 }),
          withTiming(2.5,  { duration: 120 }),
          withTiming(-1.8, { duration: 100 }),
          withTiming(1.8,  { duration: 100 }),
          withTiming(0,    { duration: 220 }),
        ), -1, false,
      );
    } else if (anim === "tremor") {
      tx.value = withRepeat(
        withSequence(
          withTiming(-3.5, { duration: 75 }),
          withTiming(3.5,  { duration: 75 }),
          withTiming(-2.2, { duration: 65 }),
          withTiming(2.2,  { duration: 65 }),
          withTiming(0,    { duration: 260 }),
        ), -1, false,
      );
    } else if (anim === "droop") {
      ty.value = withRepeat(withTiming(4.5, { duration: 3000, easing: ease }), -1, true);
    } else if (anim === "tension") {
      sc.value = withRepeat(
        withSequence(
          withTiming(1.07, { duration: 150, easing: Easing.out(Easing.exp) }),
          withTiming(1.0,  { duration: 480, easing: ease }),
          withTiming(1.05, { duration: 130, easing: Easing.out(Easing.exp) }),
          withTiming(1.0,  { duration: 720, easing: ease }),
        ), -1, false,
      );
    } else if (anim === "compress") {
      sy.value = withRepeat(withTiming(0.88, { duration: 1900, easing: ease }), -1, true);
      sc.value = withRepeat(withTiming(1.07, { duration: 1900, easing: ease }), -1, true);
    } else if (anim === "sway") {
      tx.value = withRepeat(withTiming(4.5, { duration: 3300, easing: ease }), -1, true);
    } else if (anim === "pulse") {
      sc.value = withRepeat(withTiming(1.07, { duration: 2500, easing: ease }), -1, true);
    } else if (anim === "float") {
      ty.value = withRepeat(withTiming(-6, { duration: 2300, easing: ease }), -1, true);
    } else if (anim === "bounce") {
      ty.value = withRepeat(
        withSequence(
          withTiming(-8, { duration: 440, easing: easeOut }),
          withTiming(0,  { duration: 360, easing: Easing.in(Easing.cubic) }),
          withTiming(-4, { duration: 270, easing: easeOut }),
          withTiming(0,  { duration: 230, easing: Easing.in(Easing.cubic) }),
        ), -1, false,
      );
    } else if (anim === "heartbeat") {
      sc.value = withRepeat(
        withSequence(
          withTiming(1.09, { duration: 110 }),
          withTiming(1.02, { duration: 100 }),
          withTiming(1.11, { duration: 120 }),
          withTiming(1.0,  { duration: 660 }),
        ), -1, false,
      );
    } else if (anim === "swirl") {
      tx.value = withRepeat(
        withSequence(withTiming(3.5, { duration: 850, easing: ease }), withTiming(-3.5, { duration: 850, easing: ease })),
        -1, false,
      );
      ty.value = withRepeat(
        withSequence(withTiming(-2.5, { duration: 680, easing: ease }), withTiming(2.5, { duration: 680, easing: ease })),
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

  const pad   = Math.round(size * 0.24);
  const outer = size + pad * 2;

  return (
    <View style={[styles.outer, { width: outer, height: outer }]}>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { borderRadius: outer / 2, backgroundColor: cfg.vividColor },
          auraStyle,
        ]}
      />
      <Animated.View style={motionStyle}>
        <Svg width={size} height={size} viewBox="0 0 70 70">
          {cfg.draw(cfg.vividColor, "#FFFFFF", "#0A0A0A")}
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { alignItems: "center", justifyContent: "center" },
});
