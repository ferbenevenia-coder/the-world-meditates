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

import { useColors } from "@/hooks/useColors";

type BreathingOrbProps = {
  size?: number;
  colorsOverride?: [string, string];
  running?: boolean;
};

/**
 * A slow, glowing "breathing" orb used across Home, World, and SOS Calm to
 * represent the shared rhythm of global breathing / grounding practice.
 */
export function BreathingOrb({ size = 220, colorsOverride, running = true }: BreathingOrbProps) {
  const colors = useColors();
  const scale = useSharedValue(0.86);
  const glow = useSharedValue(0.5);

  useEffect(() => {
    if (!running) return;
    scale.value = withRepeat(
      withTiming(1.08, { duration: 4200, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
    glow.value = withRepeat(
      withTiming(1, { duration: 4200, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
  }, [running]);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.35 + glow.value * 0.35,
    transform: [{ scale: 1.15 + glow.value * 0.15 }],
  }));

  const gradientColors = colorsOverride ?? [colors.goldSoft, colors.gold];

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.glow,
          glowStyle,
          { width: size * 1.4, height: size * 1.4, borderRadius: size, backgroundColor: gradientColors[1] },
        ]}
      />
      <Animated.View style={[orbStyle, { width: size, height: size, borderRadius: size }]}>
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0.2, y: 0.1 }}
          end={{ x: 0.9, y: 1 }}
          style={[styles.orb, { width: size, height: size, borderRadius: size }]}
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
  glow: {
    position: "absolute",
  },
  orb: {
    shadowColor: "#F3D9A4",
    shadowOpacity: 0.6,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 0 },
  },
});
