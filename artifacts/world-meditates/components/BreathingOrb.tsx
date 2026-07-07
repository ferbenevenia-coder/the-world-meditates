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
  /** Warm-toned 2-stop override used by SOS Calm. Defaults to cosmic violet-gold. */
  colorsOverride?: [string, string];
  running?: boolean;
};

/**
 * Luminous breathing orb — layered concentric rings with a deep violet-to-gold
 * gradient core. Represents the shared rhythm of global breathing.
 *
 * Default: cosmic multi-stop gradient (navy → violet → gold).
 * Override: warm sunrise tones (SOS Calm).
 */
export function BreathingOrb({ size = 220, colorsOverride, running = true }: BreathingOrbProps) {
  // Core pulse (4.2 s inhale-exhale)
  const scale = useSharedValue(0.88);
  const glow = useSharedValue(0.4);

  // Outer atmosphere ring — slowest pulse
  const ring1Scale = useSharedValue(1.0);
  const ring1Opacity = useSharedValue(0.18);

  // Mid ring — slightly faster, phase-offset via different base duration
  const ring2Scale = useSharedValue(0.95);
  const ring2Opacity = useSharedValue(0.28);

  // Inner halo — tightest, most visible
  const ring3Scale = useSharedValue(0.92);
  const ring3Opacity = useSharedValue(0.40);

  useEffect(() => {
    if (!running) return;

    const ease = Easing.inOut(Easing.sin);

    // Core orb
    scale.value = withRepeat(withTiming(1.10, { duration: 4200, easing: ease }), -1, true);
    glow.value = withRepeat(withTiming(1, { duration: 4200, easing: ease }), -1, true);

    // Atmosphere ring (slowest, most expansive)
    ring1Scale.value = withRepeat(withTiming(1.22, { duration: 5600, easing: ease }), -1, true);
    ring1Opacity.value = withRepeat(withTiming(0.07, { duration: 5600, easing: ease }), -1, true);

    // Mid ring
    ring2Scale.value = withRepeat(withTiming(1.14, { duration: 4800, easing: ease }), -1, true);
    ring2Opacity.value = withRepeat(withTiming(0.16, { duration: 4800, easing: ease }), -1, true);

    // Inner halo
    ring3Scale.value = withRepeat(withTiming(1.07, { duration: 3800, easing: ease }), -1, true);
    ring3Opacity.value = withRepeat(withTiming(0.30, { duration: 3800, easing: ease }), -1, true);
  }, [running]);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.22 + glow.value * 0.28,
    transform: [{ scale: 1.10 + glow.value * 0.18 }],
  }));

  const ring1Style = useAnimatedStyle(() => ({
    opacity: ring1Opacity.value,
    transform: [{ scale: ring1Scale.value }],
  }));

  const ring2Style = useAnimatedStyle(() => ({
    opacity: ring2Opacity.value,
    transform: [{ scale: ring2Scale.value }],
  }));

  const ring3Style = useAnimatedStyle(() => ({
    opacity: ring3Opacity.value,
    transform: [{ scale: ring3Scale.value }],
  }));

  const isWarm = !!colorsOverride;

  // Default: luminous cosmic gradient — deep navy → violet → sacred gold
  const coreGradient: string[] = colorsOverride
    ? colorsOverride
    : ["#090D38", "#1A166A", "#5A4FCF", "#D8B86A"];

  const glowColor = isWarm ? "#E8A87C" : "#5A4FCF";
  const ring1Color = isWarm ? "#F5D5B8" : "#3D35A0";
  const ring2Color = isWarm ? "#E8A87C" : "#5A4FCF";
  const ring3Color = isWarm ? "#D8B86A" : "#8B7DE8";

  return (
    <View style={[styles.container, { width: size * 1.7, height: size * 1.7 }]}>
      {/* Outermost atmosphere ring */}
      <Animated.View
        style={[
          styles.ring,
          ring1Style,
          {
            width: size * 1.7,
            height: size * 1.7,
            borderRadius: size,
            backgroundColor: ring1Color,
          },
        ]}
      />

      {/* Mid atmospheric ring */}
      <Animated.View
        style={[
          styles.ring,
          ring2Style,
          {
            width: size * 1.40,
            height: size * 1.40,
            borderRadius: size,
            backgroundColor: ring2Color,
          },
        ]}
      />

      {/* Inner halo */}
      <Animated.View
        style={[
          styles.ring,
          ring3Style,
          {
            width: size * 1.18,
            height: size * 1.18,
            borderRadius: size,
            backgroundColor: ring3Color,
          },
        ]}
      />

      {/* Core glow bloom behind the orb */}
      <Animated.View
        style={[
          styles.ring,
          glowStyle,
          {
            width: size,
            height: size,
            borderRadius: size,
            backgroundColor: glowColor,
          },
        ]}
      />

      {/* Core orb with cinematic gradient */}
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
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  ring: {
    position: "absolute",
  },
  orb: {
    shadowColor: "#5A4FCF",
    shadowOpacity: 0.7,
    shadowRadius: 32,
    shadowOffset: { width: 0, height: 0 },
  },
});
