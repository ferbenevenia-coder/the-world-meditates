import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

type CinematicCardProps = {
  title: string;
  subtitle: string;
  icon: keyof typeof Feather.glyphMap;
  /** Subtle tint gradient — used as a low-opacity overlay on dark glass, NOT a solid fill. */
  gradient: [string, string];
  onPress?: () => void;
  testID?: string;
};

/**
 * Dark glassmorphism hero card with a subtle gradient tint accent and glowing
 * border. Used on the Home screen for the three core experiences.
 */
export function CinematicCard({ title, subtitle, icon, gradient, onPress, testID }: CinematicCardProps) {
  const colors = useColors();

  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.wrapper,
        { opacity: pressed ? 0.88 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] },
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderRadius: colors.radius + 4,
            borderColor: colors.glassBorder,
          },
        ]}
      >
        {/* Subtle gradient tint overlay — brings warmth without heavy blocks */}
        <LinearGradient
          colors={[gradient[0] + "22", gradient[1] + "14"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, { borderRadius: colors.radius + 4 }]}
        />

        {/* Top accent glow line */}
        <LinearGradient
          colors={[gradient[0] + "55", gradient[1] + "00"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.accentLine, { borderTopLeftRadius: colors.radius + 4, borderTopRightRadius: colors.radius + 4 }]}
        />

        {/* Icon badge */}
        <View style={[styles.iconBadge, { backgroundColor: "rgba(90, 79, 207, 0.22)" }]}>
          <Feather name={icon} size={18} color={colors.gold} />
        </View>

        <View style={styles.textBlock}>
          <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>{subtitle}</Text>
        </View>

        {/* Arrow */}
        <View style={styles.arrow}>
          <Feather name="arrow-up-right" size={17} color={colors.gold} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  card: {
    padding: 22,
    minHeight: 130,
    justifyContent: "space-between",
    borderWidth: 1,
    overflow: "hidden",
  },
  accentLine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 1.5,
  },
  iconBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  textBlock: {
    gap: 5,
    marginTop: 14,
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 18.5,
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 18,
  },
  arrow: {
    position: "absolute",
    top: 20,
    right: 20,
  },
});
