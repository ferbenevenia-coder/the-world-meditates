import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassCard } from "@/components/GlassCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";

const stats = [
  { label: "Day Streak", value: "24" },
  { label: "Minutes", value: "1,840" },
  { label: "Circles", value: "3" },
];

const menuItems: { label: string; icon: keyof typeof Feather.glyphMap; onPress?: () => void }[] = [
  { label: "SOS Calm", icon: "feather", onPress: () => router.push("/sos-calm") },
  { label: "Angels in Action", icon: "heart", onPress: () => router.push("/angels-in-action") },
  { label: "Notifications", icon: "bell" },
  { label: "Privacy & Safety", icon: "shield" },
  { label: "Support", icon: "life-buoy" },
];

export default function ProfileScreen() {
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
        <View style={styles.profileHeader}>
          <View style={[styles.avatar, { backgroundColor: colors.gold }]}>
            <Text style={styles.avatarInitial}>S</Text>
          </View>
          <Text style={[styles.name, { color: colors.foreground }]}>Sam Rivera</Text>
          <Text style={[styles.intention, { color: colors.mutedForeground }]}>
            “Breathing my way back to center, one day at a time.”
          </Text>
        </View>

        <View style={styles.statsRow}>
          {stats.map((stat) => (
            <GlassCard key={stat.label} style={styles.statCard}>
              <Text style={[styles.statValue, { color: colors.gold }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>
            </GlassCard>
          ))}
        </View>

        <View>
          <SectionHeader title="Quick Access" />
          <View style={styles.menu}>
            {menuItems.map((item) => (
              <Pressable
                key={item.label}
                onPress={item.onPress}
                style={({ pressed }) => [
                  styles.menuRow,
                  { borderColor: colors.glassBorder, opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <View style={[styles.menuIcon, { backgroundColor: colors.accent }]}>
                  <Feather name={item.icon} size={16} color={colors.gold} />
                </View>
                <Text style={[styles.menuLabel, { color: colors.foreground }]}>{item.label}</Text>
                <Feather name="chevron-right" size={17} color={colors.mutedForeground} />
              </Pressable>
            ))}
          </View>
        </View>

        <Text style={[styles.footerNote, { color: colors.mutedForeground }]}>
          The World Meditates — a sanctuary, a movement, a community. This is a visual prototype.
        </Text>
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
  profileHeader: {
    alignItems: "center",
    gap: 8,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  avatarInitial: {
    fontFamily: "Inter_700Bold",
    fontSize: 28,
    color: "#141327",
  },
  name: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
  },
  intention: {
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    fontSize: 13,
    textAlign: "center",
    paddingHorizontal: 30,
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
    fontSize: 19,
  },
  statLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
  },
  menu: {
    gap: 2,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  menuIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 14.5,
    flex: 1,
  },
  footerNote: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
    textAlign: "center",
    lineHeight: 16,
    paddingHorizontal: 12,
  },
});
