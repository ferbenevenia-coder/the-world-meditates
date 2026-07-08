import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Circle, Ellipse, G, Line, Path, Svg } from "react-native-svg";

/* ─── Types ───────────────────────────────────────────────── */

type AnimType =
  | "shake" | "tremor" | "droop" | "tension" | "compress"
  | "sway"  | "pulse"  | "float" | "bounce"  | "heartbeat"
  | "swirl" | "bored"  | "clutch";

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
      <Ellipse cx="35" cy="40" rx="13" ry="14" fill={b} stroke={f} strokeWidth="2.8" />
      <Path d="M 22.5 27.5 Q 26 25 29.5 27" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Path d="M 40.5 27 Q 44 25 47.5 27.5" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Circle cx="28" cy="32.5" r="4.2" fill={b} stroke={f} strokeWidth="2.2" />
      <Circle cx="42" cy="32.5" r="4.2" fill={b} stroke={f} strokeWidth="2.2" />
      <Circle cx="29.8" cy="31.5" r="2.2" fill={f} />
      <Circle cx="43.8" cy="31.5" r="2.2" fill={f} />
      <Circle cx="30.6" cy="30.7" r="0.8" fill={b} />
      <Circle cx="44.6" cy="30.7" r="0.8" fill={b} />
      <Ellipse cx="35" cy="44" rx="2.8" ry="3.2" fill={f} />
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
      <Ellipse cx="35" cy="41" rx="18.5" ry="10.5" fill={b} stroke={f} strokeWidth="2.8" />
      <Path d="M 19.5 26 L 33 33" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <Path d="M 50.5 26 L 37 33" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <Path d="M 22.5 36 Q 27.5 34 32.5 36" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 37.5 36 Q 42.5 34 47.5 36" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 24.5 44.5 Q 28 42.5 31.5 44.5 Q 35 42 38.5 44.5 Q 42 42.5 45.5 44.5" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 7.5 38 L 14.5 38 M 12 35 L 14.5 38 L 12 41" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M 62.5 38 L 55.5 38 M 58 35 L 55.5 38 L 58 41" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

function Sad(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="39" rx="14.5" ry="16" fill={b} stroke={f} strokeWidth="2.8" />
      <Path d="M 23 29 Q 27 26.5 31 28.5" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Path d="M 39 28.5 Q 43 26.5 47 29" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Path d="M 23 33 Q 28 38 33 33" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Path d="M 37 33 Q 42 38 47 33" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Path d="M 26 45 Q 35 38.5 44 45" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Path d="M 29.5 38.5 Q 27.5 43.5 29.5 47 Q 32.5 43.5 29.5 38.5 Z" fill={v} stroke={f} strokeWidth="1.8" />
      <Path d="M 40.5 38.5 Q 38.5 43.5 40.5 47 Q 43.5 43.5 40.5 38.5 Z" fill={v} stroke={f} strokeWidth="1.8" />
    </G>
  );
}

function Angry(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="37" rx="15" ry="18" fill={b} stroke={f} strokeWidth="2.8" />
      <Path d="M 19 25 L 33.5 32.5" stroke={f} strokeWidth="4" fill="none" strokeLinecap="round" />
      <Path d="M 51 25 L 36.5 32.5" stroke={f} strokeWidth="4" fill="none" strokeLinecap="round" />
      <Ellipse cx="27.5" cy="35" rx="3.5" ry="2.2" fill={f} />
      <Ellipse cx="42.5" cy="35" rx="3.5" ry="2.2" fill={f} />
      <Path d="M 25 47 L 45 47" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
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
      <Ellipse cx="35" cy="43" rx="12" ry="12.5" fill={b} stroke={f} strokeWidth="2.8" />
      <Circle cx="28" cy="33.5" r="5" fill={b} stroke={f} strokeWidth="2.5" />
      <Circle cx="42" cy="33.5" r="5" fill={b} stroke={f} strokeWidth="2.5" />
      <Circle cx="30.2" cy="33.5" r="2.8" fill={f} />
      <Circle cx="44.2" cy="33.5" r="2.8" fill={f} />
      <Circle cx="31" cy="32.5" r="1" fill={b} />
      <Circle cx="45" cy="32.5" r="1" fill={b} />
      <Ellipse cx="35" cy="47.5" rx="2.8" ry="3.5" fill={f} />
      <Path d="M 15 32 Q 14 35.5 15 39" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Path d="M 55 32 Q 56 35.5 55 39" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </G>
  );
}

function Exhausted(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="34" cy="40" rx="13.5" ry="15" fill={b} stroke={f} strokeWidth="2.8" />
      <Circle cx="28" cy="32.5" r="3.5" fill={b} stroke={f} strokeWidth="1.8" />
      <Circle cx="42" cy="32.5" r="3.5" fill={b} stroke={f} strokeWidth="1.8" />
      <Path d="M 24.5 31 Q 28 35 31.5 31 L 31.5 29.5 Q 28 27 24.5 29.5 Z" fill={v} stroke={f} strokeWidth="2" />
      <Path d="M 38.5 31 Q 42 35 45.5 31 L 45.5 29.5 Q 42 27 38.5 29.5 Z" fill={v} stroke={f} strokeWidth="2" />
      <Ellipse cx="34" cy="45" rx="4" ry="3" fill={f} />
      <Path d="M 48 24 L 55 24 L 48 17.5 L 55 17.5" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M 53 14.5 L 59 14.5 L 53 9 L 59 9" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

function Lonely(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="33" cy="42" rx="12" ry="13" fill={b} stroke={f} strokeWidth="2.8" />
      <Circle cx="27.5" cy="36" r="3.2" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="37.5" cy="36" r="3.2" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="26" cy="36" r="1.8" fill={f} />
      <Circle cx="36" cy="36" r="1.8" fill={f} />
      <Path d="M 26.5 46 Q 33 47.5 39.5 46" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Line x1="56" y1="18" x2="56" y2="22" stroke={f} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <Line x1="54" y1="20" x2="58" y2="20" stroke={f} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <Line x1="61" y1="33" x2="61" y2="36" stroke={f} strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <Line x1="59.5" y1="34.5" x2="62.5" y2="34.5" stroke={f} strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
    </G>
  );
}

function Confused(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="39" rx="14" ry="15" fill={b} stroke={f} strokeWidth="2.8" />
      <Path d="M 22.5 27 Q 26.5 24 30.5 26.5" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Path d="M 39.5 29.5 Q 43 27.5 46.5 29.5" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Circle cx="28" cy="33" r="3" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="28" cy="33" r="1.6" fill={f} />
      <Circle cx="43" cy="32.5" r="4.5" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="44" cy="32.5" r="2.5" fill={f} />
      <Path d="M 26 44 Q 30 41.5 34 44 Q 38 46.5 42 44" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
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
      <Ellipse cx="35" cy="37.5" rx="16.5" ry="17" fill={b} stroke={f} strokeWidth="2.8" />
      <Path d="M 22.5 30 Q 28 25 33.5 30" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <Path d="M 36.5 30 Q 42 25 47.5 30" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <Path d="M 24 44 Q 35 53 46 44" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <Circle cx="19" cy="41" r="4.5" fill="#FF9933" opacity="0.4" />
      <Circle cx="51" cy="41" r="4.5" fill="#FF9933" opacity="0.4" />
      <Path d="M 10 20 Q 11.5 17 14 20 Q 16.5 17 18 20 Q 14 25.5 10 20 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.5" />
      <Path d="M 52 14 Q 54 11 56.5 14 Q 59 11 61 14 Q 56.5 20 52 14 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.5" />
    </G>
  );
}

function Love(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="37" rx="16" ry="16.5" fill={b} stroke={f} strokeWidth="2.8" />
      <Circle cx="28" cy="32" r="3.5" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="42" cy="32" r="3.5" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="28" cy="32.5" r="2" fill={f} />
      <Circle cx="42" cy="32.5" r="2" fill={f} />
      <Path d="M 24.5 31 Q 28 29 31.5 31" stroke={f} strokeWidth="2.2" fill={b} strokeLinecap="round" />
      <Path d="M 38.5 31 Q 42 29 45.5 31" stroke={f} strokeWidth="2.2" fill={b} strokeLinecap="round" />
      <Path d="M 26 43 Q 35 51 44 43" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Ellipse cx="19.5" cy="40" rx="5.5" ry="3.5" fill="rgba(255,80,120,0.35)" />
      <Ellipse cx="50.5" cy="40" rx="5.5" ry="3.5" fill="rgba(255,80,120,0.35)" />
      <Path d="M 10 22 Q 12 19 14.5 22 Q 17 19 19 22 Q 14.5 27.5 10 22 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.5" />
      <Path d="M 51 17 Q 53 14 55.5 17 Q 58 14 60 17 Q 55.5 22.5 51 17 Z" fill="#FF4FA3" stroke={f} strokeWidth="1.5" />
    </G>
  );
}

function Hopeful(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="39.5" rx="14.5" ry="16" fill={b} stroke={f} strokeWidth="2.8" />
      <Circle cx="28" cy="33" r="3.5" fill={b} stroke={f} strokeWidth="2.2" />
      <Circle cx="42" cy="33" r="3.5" fill={b} stroke={f} strokeWidth="2.2" />
      <Circle cx="28" cy="31.4" r="2" fill={f} />
      <Circle cx="42" cy="31.4" r="2" fill={f} />
      <Path d="M 28.5 44.5 Q 35 50 41.5 44.5" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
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
      <Path d="M 22.5 31 Q 28 26 33.5 31" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <Path d="M 36.5 31 Q 42 26 47.5 31" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <Path d="M 27 43.5 Q 35 49.5 43 43.5" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Circle cx="35" cy="13.5" r="3" fill={f} />
      <Circle cx="53" cy="23" r="2.5" fill={f} />
      <Circle cx="59" cy="38" r="1.8" fill={f} />
      <Line x1="16" y1="18" x2="16" y2="24" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
      <Line x1="13" y1="21" x2="19" y2="21" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
    </G>
  );
}

function Joyful(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      <Ellipse cx="35" cy="36" rx="15.5" ry="15.5" fill={b} stroke={f} strokeWidth="2.8" />
      <Path d="M 22.5 29.5 Q 28 23.5 33.5 29.5" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <Path d="M 36.5 29.5 Q 42 23.5 47.5 29.5" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <Path d="M 22 41 Q 35 53 48 41" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <Circle cx="19.5" cy="39" r="5" fill="#FF9933" opacity="0.5" />
      <Circle cx="50.5" cy="39" r="5" fill="#FF9933" opacity="0.5" />
      <Line x1="35" y1="12.5" x2="35" y2="7.5" stroke={f} strokeWidth="3" strokeLinecap="round" />
      <Line x1="47.5" y1="16" x2="51.5" y2="12" stroke={f} strokeWidth="3" strokeLinecap="round" />
      <Line x1="22.5" y1="16" x2="18.5" y2="12" stroke={f} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="35" cy="5.5" r="2.5" fill={f} />
    </G>
  );
}

function Bored(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Slouched body, leaning */}
      <Ellipse cx="35" cy="41" rx="14" ry="14.5" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Left eye — heavy droopy lid covering most */}
      <Circle cx="27.5" cy="33" r="4" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="27.5" cy="34.2" r="2.2" fill={f} />
      <Path d="M 23.5 30.5 Q 27.5 35 31.5 30.5 L 31.5 28 Q 27.5 24.5 23.5 28 Z" fill={v} stroke={f} strokeWidth="1.8" />
      {/* Right eye — same droopy lid */}
      <Circle cx="42.5" cy="33" r="4" fill={b} stroke={f} strokeWidth="2" />
      <Circle cx="42.5" cy="34.2" r="2.2" fill={f} />
      <Path d="M 38.5 30.5 Q 42.5 35 46.5 30.5 L 46.5 28 Q 42.5 24.5 38.5 28 Z" fill={v} stroke={f} strokeWidth="1.8" />
      {/* Flat bored mouth — slightly open */}
      <Path d="M 27.5 46.5 Q 35 49 42.5 46.5" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Hand propping up head on left side */}
      <Path d="M 13.5 36 Q 14 32 18 32.5 Q 20 33 20.5 36.5 Q 21 40 19 44 Q 17 47 14.5 46" stroke={f} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Single big Z — boredom */}
      <Path d="M 49 12 L 58 12 L 49 22 L 58 22" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Small z */}
      <Path d="M 51 7 L 56.5 7 L 51 13 L 56.5 13" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
    </G>
  );
}

function Anguish(v: string, b: string, f: string) {
  return (
    <G>
      <Circle cx="35" cy="35" r="34" fill={v} />
      {/* Compressed hunched body — chest-gripping tension */}
      <Ellipse cx="35" cy="41" rx="13" ry="14" fill={b} stroke={f} strokeWidth="2.8" />
      {/* Tightly furrowed brows — more extreme than sad */}
      <Path d="M 21.5 25.5 Q 26 22.5 30.5 25.5" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <Path d="M 39.5 25.5 Q 44 22.5 48.5 25.5" stroke={f} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      {/* Tight squeezed eyes — not open panic, felt inward */}
      <Path d="M 22 31 Q 27.5 27.5 33 31" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Path d="M 37 31 Q 42.5 27.5 48 31" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Small tear droplets forming — about to break */}
      <Path d="M 27.5 34 Q 25.5 38 27.5 41 Q 30 38 27.5 34 Z" fill={v} stroke={f} strokeWidth="1.5" opacity="0.9" />
      <Path d="M 42.5 34 Q 40.5 38 42.5 41 Q 45 38 42.5 34 Z" fill={v} stroke={f} strokeWidth="1.5" opacity="0.9" />
      {/* Tight trembling mouth */}
      <Path d="M 27 46.5 Q 31 44 35 46.5 Q 39 44 43 46.5" stroke={f} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* Arms hugging / gripping chest */}
      <Path d="M 22 38 Q 27 34.5 33 36" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Path d="M 48 38 Q 43 34.5 37 36" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Glowing heart at chest — trapped anguish */}
      <Path d="M 31.5 43 Q 33.5 40.5 35 43 Q 36.5 40.5 38.5 43 Q 35 47.5 31.5 43 Z" fill="#C084FC" stroke={f} strokeWidth="1.5" opacity="0.85" />
      {/* Pressure curves beside head */}
      <Path d="M 11 28 Q 9 33 11 38" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.65" />
      <Path d="M 59 28 Q 61 33 59 38" stroke={f} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.65" />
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
  bored:     { vividColor: "#B5CC49", anim: "bored",     draw: Bored },
  anguish:   { vividColor: "#8B2FC9", anim: "clutch",    draw: Anguish },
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
  const aOp = useSharedValue(0.42);
  const aSc = useSharedValue(1);

  // Separate scales: bubble container vs character pop-out
  const selBubble = useSharedValue(1);
  const selSc     = useSharedValue(1);
  const selGlow   = useSharedValue(0);

  useEffect(() => {
    // Bubble scales up moderately; character pops out much more
    selBubble.value = withSpring(selected ? 1.10 : 1, { damping: 14, stiffness: 180 });
    selSc.value     = withSpring(selected ? 1.42 : 1, { damping: 11, stiffness: 200 });
    selGlow.value   = withTiming(selected ? 1 : 0, { duration: 160 });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  useEffect(() => {
    tx.value = 0; ty.value = 0; sc.value = 1; sy.value = 1;
    aOp.value = 0.42; aSc.value = 1;

    const ease    = Easing.inOut(Easing.sin);
    const easeOut = Easing.out(Easing.cubic);

    // Aura breathes more visibly
    aOp.value = withRepeat(withTiming(0.78, { duration: 2400, easing: ease }), -1, true);
    aSc.value = withRepeat(withTiming(1.14, { duration: 2400, easing: ease }), -1, true);

    const anim = cfg.anim;

    if (anim === "shake") {
      // Anxious — bigger nervous dart side-to-side
      tx.value = withRepeat(
        withSequence(
          withTiming(-4.5, { duration: 90 }),
          withTiming(4.5,  { duration: 90 }),
          withTiming(-3,   { duration: 75 }),
          withTiming(3,    { duration: 75 }),
          withTiming(-1.5, { duration: 60 }),
          withTiming(1.5,  { duration: 60 }),
          withTiming(0,    { duration: 200 }),
        ), -1, false,
      );
    } else if (anim === "tremor") {
      // Fearful — intense rapid tremble then pause
      tx.value = withRepeat(
        withSequence(
          withTiming(-5,   { duration: 60 }),
          withTiming(5,    { duration: 60 }),
          withTiming(-3.5, { duration: 55 }),
          withTiming(3.5,  { duration: 55 }),
          withTiming(-2,   { duration: 50 }),
          withTiming(2,    { duration: 50 }),
          withTiming(0,    { duration: 280 }),
        ), -1, false,
      );
      ty.value = withRepeat(
        withSequence(
          withTiming(-2,  { duration: 120 }),
          withTiming(2,   { duration: 120 }),
          withTiming(0,   { duration: 400 }),
        ), -1, false,
      );
    } else if (anim === "droop") {
      // Sad — heavy droop down, slow lift
      ty.value = withRepeat(withTiming(9, { duration: 2600, easing: ease }), -1, true);
    } else if (anim === "tension") {
      // Angry — sharp fiery bursts
      sc.value = withRepeat(
        withSequence(
          withTiming(1.14, { duration: 110, easing: Easing.out(Easing.exp) }),
          withTiming(1.0,  { duration: 350, easing: ease }),
          withTiming(1.10, { duration: 90,  easing: Easing.out(Easing.exp) }),
          withTiming(1.0,  { duration: 600, easing: ease }),
        ), -1, false,
      );
      ty.value = withRepeat(
        withSequence(
          withTiming(-4, { duration: 90 }),
          withTiming(0,  { duration: 200 }),
          withTiming(-3, { duration: 70 }),
          withTiming(0,  { duration: 800 }),
        ), -1, false,
      );
    } else if (anim === "compress") {
      // Stressed — visible squish and expand
      sy.value = withRepeat(withTiming(0.82, { duration: 1600, easing: ease }), -1, true);
      sc.value = withRepeat(withTiming(1.12, { duration: 1600, easing: ease }), -1, true);
    } else if (anim === "sway") {
      // Exhausted — heavy sag side to side
      tx.value = withRepeat(withTiming(7, { duration: 3000, easing: ease }), -1, true);
      ty.value = withRepeat(withTiming(4, { duration: 3000, easing: ease }), -1, true);
    } else if (anim === "pulse") {
      // Lonely / Grateful / Peaceful — gentle glow pulse
      sc.value = withRepeat(withTiming(1.12, { duration: 2200, easing: ease }), -1, true);
    } else if (anim === "float") {
      // Hopeful — upward light rise
      ty.value = withRepeat(withTiming(-11, { duration: 2100, easing: ease }), -1, true);
    } else if (anim === "bounce") {
      // Joyful — high happy bounces
      ty.value = withRepeat(
        withSequence(
          withTiming(-13, { duration: 380, easing: easeOut }),
          withTiming(0,   { duration: 300, easing: Easing.in(Easing.cubic) }),
          withTiming(-7,  { duration: 240, easing: easeOut }),
          withTiming(0,   { duration: 200, easing: Easing.in(Easing.cubic) }),
          withTiming(-3,  { duration: 160, easing: easeOut }),
          withTiming(0,   { duration: 160, easing: Easing.in(Easing.cubic) }),
        ), -1, false,
      );
    } else if (anim === "heartbeat") {
      // Love — pronounced heartbeat rhythm
      sc.value = withRepeat(
        withSequence(
          withTiming(1.14, { duration: 100 }),
          withTiming(1.04, { duration: 90 }),
          withTiming(1.18, { duration: 110 }),
          withTiming(1.0,  { duration: 600 }),
        ), -1, false,
      );
    } else if (anim === "swirl") {
      // Confused — wobbly tilting orbit
      tx.value = withRepeat(
        withSequence(
          withTiming(5.5, { duration: 750, easing: ease }),
          withTiming(-5.5, { duration: 750, easing: ease }),
        ), -1, false,
      );
      ty.value = withRepeat(
        withSequence(
          withTiming(-3.5, { duration: 600, easing: ease }),
          withTiming(3.5,  { duration: 600, easing: ease }),
        ), -1, false,
      );
    } else if (anim === "bored") {
      // Bored — very slow head droop + occasional lethargic lift (sigh)
      ty.value = withRepeat(
        withSequence(
          withTiming(8,  { duration: 3800, easing: ease }),
          withTiming(0,  { duration: 1200, easing: ease }),
          withTiming(10, { duration: 4200, easing: ease }),
          withTiming(1,  { duration: 1000, easing: ease }),
        ), -1, false,
      );
    } else if (anim === "clutch") {
      // Anguish — slow chest compression with slight tremor
      sc.value = withRepeat(
        withSequence(
          withTiming(0.91, { duration: 1400, easing: ease }),
          withTiming(1.0,  { duration: 1800, easing: ease }),
        ), -1, false,
      );
      ty.value = withRepeat(
        withSequence(
          withTiming(3.5, { duration: 1400, easing: ease }),
          withTiming(0,   { duration: 1800, easing: ease }),
        ), -1, false,
      );
      tx.value = withRepeat(
        withSequence(
          withTiming(-1.5, { duration: 200 }),
          withTiming(1.5,  { duration: 200 }),
          withTiming(0,    { duration: 2800 }),
        ), -1, false,
      );
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emotionId]);

  // Character: big upward pop out of bubble on select
  const motionStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: tx.value },
      { translateY: ty.value - (selSc.value - 1) * 24 },
      { scale: sc.value * selSc.value },
      { scaleY: sy.value },
    ],
  }));

  // Aura glows much stronger when selected
  const auraStyle = useAnimatedStyle(() => ({
    opacity: Math.min(aOp.value + selGlow.value * 0.50, 0.97),
    transform: [{ scale: aSc.value * (1 + selGlow.value * 0.34) }],
  }));

  // Whole bubble container scales up slightly — separate from character
  const bubbleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: selBubble.value }],
  }));

  // Tight padding — character fills ~80% of bubble diameter
  const pad   = Math.round(size * 0.12);
  const outer = size + pad * 2;

  return (
    <Animated.View style={[styles.outer, { width: outer, height: outer }, bubbleStyle]}>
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
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  outer: { alignItems: "center", justifyContent: "center" },
});
