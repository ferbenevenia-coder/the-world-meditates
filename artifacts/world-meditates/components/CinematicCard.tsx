import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

type CinematicCardProps = {
  title: string;
  subtitle: string;
  icon: keyof typeof Feather.glyphMap;
  gradient: [string, string];
  onPress?: () => void;
  testID?: string;
};

/** Large hero-style card used on the Home screen for the three core experiences. */
export function CinematicCard({ title, subtitle, icon, gradient, onPress, testID }: CinematicCardProps) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [styles.wrapper, { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, { borderRadius: colors.radius + 4 }]}
      >
        <View style={styles.iconBadge}>
          <Feather name={icon} size={20} color="#141327" />
        </View>
        <View style={styles.textBlock}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
        <View style={styles.arrow}>
          <Feather name="arrow-up-right" size={18} color="#141327" />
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
    padding: 22,
    minHeight: 132,
    justifyContent: "space-between",
  },
  iconBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(20, 19, 39, 0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  textBlock: {
    gap: 4,
    marginTop: 12,
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 19,
    color: "#141327",
  },
  subtitle: {
    fontFamily: "Inter_500Medium",
    fontSize: 13.5,
    color: "rgba(20, 19, 39, 0.72)",
    lineHeight: 18,
  },
  arrow: {
    position: "absolute",
    top: 20,
    right: 20,
  },
});
