import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { GlassCard } from "@/components/GlassCard";
import { PillButton } from "@/components/PillButton";
import { useColors } from "@/hooks/useColors";
import type { WellnessCircle } from "@/constants/mockData";

type CircleCardProps = {
  circle: WellnessCircle;
  joined?: boolean;
  onJoin?: () => void;
};

export function CircleCard({ circle, joined, onJoin }: CircleCardProps) {
  const colors = useColors();
  return (
    <GlassCard style={styles.card}>
      <View style={styles.headerRow}>
        <View style={[styles.iconCircle, { backgroundColor: colors.accent }]}>
          <Feather name={circle.icon as keyof typeof Feather.glyphMap} size={17} color={colors.gold} />
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.name, { color: colors.foreground }]}>{circle.name}</Text>
          <Text style={[styles.members, { color: colors.mutedForeground }]}>
            {circle.members.toLocaleString()} members
          </Text>
        </View>
      </View>
      <Text style={[styles.description, { color: colors.mutedForeground }]}>{circle.description}</Text>
      <View style={[styles.activityRow, { borderColor: colors.glassBorder }]}>
        <Feather name="calendar" size={13} color={colors.gold} />
        <Text style={[styles.activityText, { color: colors.foreground }]} numberOfLines={1}>
          {circle.nextActivity}
        </Text>
      </View>
      <PillButton
        label={joined ? "Joined" : "Join Circle"}
        icon={joined ? "check" : "plus"}
        variant={joined ? "outline" : "solid"}
        onPress={onJoin}
      />
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
    width: 260,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
  },
  members: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
  description: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 18,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
  },
  activityText: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    flex: 1,
  },
});
