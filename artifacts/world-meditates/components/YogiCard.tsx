import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { GlassCard } from "@/components/GlassCard";
import { PillButton } from "@/components/PillButton";
import { useColors } from "@/hooks/useColors";
import type { Yogi } from "@/constants/mockData";

type YogiCardProps = {
  yogi: Yogi;
  onConnect?: () => void;
  onMeditateTogether?: () => void;
};

export function YogiCard({ yogi, onConnect, onMeditateTogether }: YogiCardProps) {
  const colors = useColors();
  return (
    <GlassCard style={styles.card}>
      <View style={styles.headerRow}>
        <View style={[styles.avatar, { backgroundColor: yogi.avatarColor }]}>
          <Text style={styles.avatarInitial}>{yogi.name.charAt(0)}</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.name, { color: colors.foreground }]}>{yogi.name}</Text>
          <View style={styles.locationRow}>
            <Feather name="map-pin" size={11} color={colors.mutedForeground} />
            <Text style={[styles.location, { color: colors.mutedForeground }]}>{yogi.location}</Text>
          </View>
        </View>
      </View>

      <Text style={[styles.style, { color: colors.gold }]}>{yogi.style}</Text>
      <Text style={[styles.intention, { color: colors.mutedForeground }]}>“{yogi.intention}”</Text>

      <View style={styles.tagRow}>
        {yogi.interests.map((interest) => (
          <View key={interest} style={[styles.tag, { backgroundColor: colors.accent }]}>
            <Text style={[styles.tagText, { color: colors.foreground }]}>{interest}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actionsRow}>
        <View style={{ flex: 1 }}>
          <PillButton label="Connect" icon="user-plus" variant="outline" onPress={onConnect} />
        </View>
        <View style={{ flex: 1 }}>
          <PillButton label="Meditate" icon="sun" onPress={onMeditateTogether} />
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 10,
    width: 260,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    color: "#141327",
  },
  headerText: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15.5,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  location: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
  },
  style: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12.5,
  },
  intention: {
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    fontSize: 12.5,
    lineHeight: 17,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  tagText: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
});
