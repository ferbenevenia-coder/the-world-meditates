import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

type BreathingOrbProps = {
  size?: number;
  colorsOverride?: [string, string];
  running?: boolean;
};

export function BreathingOrb({ size = 220, colorsOverride, running = true }: BreathingOrbProps) {
  const scale      = useSharedValue(0.88);
  const glow       = useSharedValue(0.4);
  const ring1Scale = useSharedValue(1.0);
  const ring1Op    = useSharedValue(0.22);
  const ring2Scale = useSharedValue(0.95);
  const ring2Op    = useSharedValue(0.32);
  const ring3Scale = useSharedValue(0.92);
  const ring3Op    = useSharedValue(0.45);

  useEffect(() => {
    if (!running) return;
    const ease = Easing.inOut(Easing.sin);
    scale.value      = withRepeat(withTiming(1.10,  { duration: 4200, easing: ease }), -1, true);
    glow.value       = withRepeat(withTiming(1,     { duration: 4200, easing: ease }), -1, true);
    ring1Scale.value = withRepeat(withTiming(1.22,  { duration: 5600, easing: ease }), -1, true);
    ring1Op.value    = withRepeat(withTiming(0.08,  { duration: 5600, easing: ease }), -1, true);
    ring2Scale.value = withRepeat(withTiming(1.14,  { duration: 4800, easing: ease }), -1, true);
    ring2Op.value    = withRepeat(withTiming(0.18,  { duration: 4800, easing: ease }), -1, true);
    ring3Scale.value = withRepeat(withTiming(1.07,  { duration: 3800, easing: ease }), -1, true);
    ring3Op.value    = withRepeat(withTiming(0.35,  { duration: 3800, easing: ease }), -1, true);
  }, [running]);

  const orbStyle   = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const glowStyle  = useAnimatedStyle(() => ({ opacity: 0.28 + glow.value * 0.32, transform: [{ scale: 1.10 + glow.value * 0.20 }] }));
  const ring1Style = useAnimatedStyle(() => ({ opacity: ring1Op.value, transform: [{ scale: ring1Scale.value }] }));
  const ring2Style = useAnimatedStyle(() => ({ opacity: ring2Op.value, transform: [{ scale: ring2Scale.value }] }));
  const ring3Style = useAnimatedStyle(() => ({ opacity: ring3Op.value, transform: [{ scale: ring3Scale.value }] }));

  const coreGradient: string[] = colorsOverride
    ? colorsOverride
    : ["#FF4E1F", "#FFD21F", "#21D6C5"];

  const glowColor  = colorsOverride ? "#FF6B4A" : "#FFD21F";
  const ring1Color = colorsOverride ? "#F5D5B8" : "#21D6C5";
  const ring2Color = colorsOverride ? "#E8A87C" : "#FF4FA3";
  const ring3Color = colorsOverride ? "#D8B86A" : "#FFD21F";

  return (
    <View style={[styles.container, { width: size * 1.7, height: size * 1.7 }]}>
      <Animated.View style={[styles.ring, ring1Style, { width: size * 1.7, height: size * 1.7, borderRadius: size, backgroundColor: ring1Color }]} />
      <Animated.View style={[styles.ring, ring2Style, { width: size * 1.40, height: size * 1.40, borderRadius: size, backgroundColor: ring2Color }]} />
      <Animated.View style={[styles.ring, ring3Style, { width: size * 1.18, height: size * 1.18, borderRadius: size, backgroundColor: ring3Color }]} />
      <Animated.View style={[styles.ring, glowStyle,  { width: size, height: size, borderRadius: size, backgroundColor: glowColor }]} />
      <Animated.View style={[orbStyle, { position: "absolute", width: size, height: size }]}>
        <LinearGradient
          colors={coreGradient as [string, string, ...string[]]}
          start={{ x: 0.15, y: 0.0 }}
          end={{ x: 0.85, y: 1.0 }}
          style={[styles.orb, { width: size, height: size, borderRadius: size / 2 }]}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center" },
  ring: { position: "absolute" },
  orb: {
    shadowColor: "#FFD21F",
    shadowOpacity: 0.8,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 0 },
  },
});
