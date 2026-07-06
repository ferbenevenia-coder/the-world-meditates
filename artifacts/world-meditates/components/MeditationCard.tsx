import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { GlassCard } from "@/components/GlassCard";
import { useColors } from "@/hooks/useColors";
import type { Meditation } from "@/constants/mockData";

type MeditationCardProps = {
  meditation: Meditation;
  onPress?: () => void;
};

export function MeditationCard({ meditation, onPress }: MeditationCardProps) {
  const colors = useColors();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1 }]}>
      <GlassCard style={styles.card}>
        <View style={[styles.playCircle, { backgroundColor: colors.gold }]}>
          <Feather name="play" size={16} color={colors.primaryForeground} />
        </View>
        <View style={styles.textBlock}>
          <Text style={[styles.title, { color: colors.foreground }]}>{meditation.title}</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>{meditation.subtitle}</Text>
          <Text style={[styles.meta, { color: colors.gold }]}>
            {meditation.duration} · {meditation.narrator}
          </Text>
        </View>
      </GlassCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  playCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  textBlock: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15.5,
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 12.5,
  },
  meta: {
    fontFamily: "Inter_500Medium",
    fontSize: 11.5,
    marginTop: 2,
  },
});
