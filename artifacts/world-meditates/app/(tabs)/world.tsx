import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BreathingOrb } from "@/components/BreathingOrb";
import { GlassCard } from "@/components/GlassCard";
import { PillButton } from "@/components/PillButton";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";
import { globalStats } from "@/constants/mockData";

const liveFeed = [
  { country: "Brazil", count: 18240, flag: "BR" },
  { country: "India", count: 24310, flag: "IN" },
  { country: "Portugal", count: 6120, flag: "PT" },
  { country: "Japan", count: 11980, flag: "JP" },
  { country: "South Africa", count: 5240, flag: "ZA" },
  { country: "Mexico", count: 9870, flag: "MX" },
];

export default function WorldScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + (isWeb ? 67 : 20), paddingBottom: insets.bottom + (isWeb ? 118 : 110) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.foreground }]}>Breathe with the World</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            Join global meditations and feel millions breathing together.
          </Text>
        </View>

        <View style={styles.orbSection}>
          <BreathingOrb size={190} colorsOverride={[colors.goldSoft, colors.gold]} />
          <Text style={[styles.orbCount, { color: colors.foreground }]}>
            {globalStats.breathingNow.toLocaleString()}
          </Text>
          <Text style={[styles.orbLabel, { color: colors.mutedForeground }]}>breathing right now</Text>
          <PillButton label="Join Global Meditation" icon="play" />
        </View>

        <View style={styles.statsRow}>
          <GlassCard style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.gold }]}>
              {globalStats.todayTotal.toLocaleString()}
            </Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>breaths shared today</Text>
          </GlassCard>
          <GlassCard style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.gold }]}>{globalStats.countriesActive}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>countries active</Text>
          </GlassCard>
        </View>

        <View>
          <SectionHeader title="Live Around the World" subtitle="A glimpse of the global breath, right now." />
          <View style={styles.feedList}>
            {liveFeed.map((item) => (
              <View key={item.country} style={[styles.feedRow, { borderColor: colors.glassBorder }]}>
                <View style={[styles.flagBadge, { backgroundColor: colors.accent }]}>
                  <Text style={[styles.flagText, { color: colors.gold }]}>{item.flag}</Text>
                </View>
                <Text style={[styles.feedCountry, { color: colors.foreground }]}>{item.country}</Text>
                <Text style={[styles.feedCount, { color: colors.mutedForeground }]}>
                  {item.count.toLocaleString()} breathing
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View>
          <SectionHeader title="Two Ways to Reach Out" subtitle="Support flows in both directions." />
          <View style={styles.linkStack}>
            <GlassCard style={styles.linkCard}>
              <View style={[styles.linkIcon, { backgroundColor: "rgba(255, 176, 122, 0.16)" }]}>
                <Feather name="feather" size={18} color={colors.sunrise} />
              </View>
              <View style={styles.linkText}>
                <Text style={[styles.linkTitle, { color: colors.foreground }]}>SOS Calm</Text>
                <Text style={[styles.linkSubtitle, { color: colors.mutedForeground }]}>
                  Immediate emotional support when you feel overwhelmed.
                </Text>
              </View>
              <PillButton label="Open" variant="outline" onPress={() => router.push("/sos-calm")} />
            </GlassCard>

            <GlassCard style={styles.linkCard}>
              <View style={[styles.linkIcon, { backgroundColor: "rgba(232, 183, 93, 0.16)" }]}>
                <Feather name="heart" size={18} color={colors.gold} />
              </View>
              <View style={styles.linkText}>
                <Text style={[styles.linkTitle, { color: colors.foreground }]}>Angels in Action</Text>
                <Text style={[styles.linkSubtitle, { color: colors.mutedForeground }]}>
                  When you cannot help directly, you can help someone be seen.
                </Text>
              </View>
              <PillButton label="Open" variant="outline" onPress={() => router.push("/angels-in-action")} />
            </GlassCard>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    gap: 26,
  },
  header: {
    gap: 6,
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 26,
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 13.5,
    lineHeight: 19,
  },
  orbSection: {
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
  },
  orbCount: {
    fontFamily: "Inter_700Bold",
    fontSize: 24,
    marginTop: 6,
  },
  orbLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 12.5,
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statValue: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
  },
  statLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
    textAlign: "center",
  },
  feedList: {
    gap: 2,
  },
  feedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  flagBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  flagText: {
    fontFamily: "Inter_700Bold",
    fontSize: 11,
  },
  feedCountry: {
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    flex: 1,
  },
  feedCount: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
  linkStack: {
    gap: 12,
  },
  linkCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  linkIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  linkText: {
    flex: 1,
    gap: 2,
  },
  linkTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
  linkSubtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
    lineHeight: 15,
  },
});
