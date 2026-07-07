import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type CinematicCardProps = {
  title: string;
  subtitle: string;
  icon: keyof typeof Feather.glyphMap;
  gradient: [string, string];
  /** Use dark (black) text — for light-colored cards like yellow or aqua */
  textDark?: boolean;
  onPress?: () => void;
  testID?: string;
};

/**
 * Bold editorial hero card — vivid solid gradient background,
 * strong rounded corners, high-contrast typography.
 */
export function CinematicCard({
  title,
  subtitle,
  icon,
  gradient,
  textDark = false,
  onPress,
  testID,
}: CinematicCardProps) {
  const textColor    = textDark ? "#050505" : "#FFFFFF";
  const subtextColor = textDark ? "rgba(5,5,5,0.68)" : "rgba(255,255,255,0.78)";
  const badgeBg      = textDark ? "rgba(0,0,0,0.13)" : "rgba(255,255,255,0.18)";

  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.wrapper,
        { opacity: pressed ? 0.92 : 1, transform: [{ scale: pressed ? 0.975 : 1 }] },
      ]}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Icon badge */}
        <View style={[styles.iconBadge, { backgroundColor: badgeBg }]}>
          <Feather name={icon} size={26} color={textColor} />
        </View>

        <View style={styles.textBlock}>
          <Text style={[styles.title, { color: textColor }]}>{title}</Text>
          <Text style={[styles.subtitle, { color: subtextColor }]}>{subtitle}</Text>
        </View>

        {/* Arrow */}
        <View style={[styles.arrowBadge, { backgroundColor: badgeBg }]}>
          <Feather name="arrow-up-right" size={16} color={textColor} />
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  card: {
    padding: 24,
    minHeight: 162,
    borderRadius: 28,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  iconBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
  },
  textBlock: {
    gap: 6,
    marginTop: 16,
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    lineHeight: 27,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 18.5,
  },
  arrowBadge: {
    position: "absolute",
    top: 22,
    right: 22,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
});
