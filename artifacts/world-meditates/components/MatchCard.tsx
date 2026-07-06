import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { GlassCard } from "@/components/GlassCard";
import { PillButton } from "@/components/PillButton";
import { useColors } from "@/hooks/useColors";
import type { ConsciousMatch } from "@/constants/mockData";

type MatchCardProps = {
  match: ConsciousMatch;
  onConnect?: () => void;
};

export function MatchCard({ match, onConnect }: MatchCardProps) {
  const colors = useColors();
  return (
    <GlassCard style={styles.card}>
      <View style={styles.headerRow}>
        <View style={[styles.avatar, { backgroundColor: match.avatarColor }]}>
          <Text style={styles.avatarInitial}>{match.name.charAt(0)}</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.name, { color: colors.foreground }]}>{match.name}</Text>
          <View style={styles.locationRow}>
            <Feather name="map-pin" size={11} color={colors.mutedForeground} />
            <Text style={[styles.location, { color: colors.mutedForeground }]}>{match.location}</Text>
          </View>
        </View>
      </View>

      <Text style={[styles.intention, { color: colors.foreground }]}>“{match.intention}”</Text>

      <View style={styles.tagRow}>
        {match.practices.map((practice) => (
          <View key={practice} style={[styles.tag, { backgroundColor: colors.accent }]}>
            <Text style={[styles.tagText, { color: colors.foreground }]}>{practice}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.connectionRow, { borderColor: colors.glassBorder }]}>
        {match.connectionTypes.map((type) => (
          <View key={type} style={[styles.connectionPill, { borderColor: colors.gold }]}>
            <Text style={[styles.connectionText, { color: colors.gold }]}>{type}</Text>
          </View>
        ))}
      </View>

      <PillButton label="Send a Connection" icon="feather" onPress={onConnect} />
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
    width: 280,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontFamily: "Inter_700Bold",
    fontSize: 19,
    color: "#141327",
  },
  headerText: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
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
  intention: {
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    fontSize: 13,
    lineHeight: 18,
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
  connectionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
  },
  connectionPill: {
    paddingVertical: 3,
    paddingHorizontal: 9,
    borderRadius: 999,
    borderWidth: 1,
  },
  connectionText: {
    fontFamily: "Inter_500Medium",
    fontSize: 10.5,
  },
});
