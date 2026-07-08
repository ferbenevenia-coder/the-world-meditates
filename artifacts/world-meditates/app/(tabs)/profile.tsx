import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassCard } from "@/components/GlassCard";
import { LanguageSelector } from "@/components/LanguageSelector";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

export default function ProfileScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";

  const stats = [
    { labelKey: "prof_streak",  value: "24" },
    { labelKey: "prof_minutes", value: "1,840" },
    { labelKey: "prof_circles", value: "3" },
  ] as const;

  const menuItems = [
    { labelKey: "prof_sos",           icon: "feather" as const, onPress: () => router.push("/sos-calm") },
    { labelKey: "prof_angels",        icon: "heart"   as const, onPress: () => router.push("/angels-in-action") },
    { labelKey: "prof_notifications", icon: "bell"    as const },
    { labelKey: "prof_privacy",       icon: "shield"  as const },
    { labelKey: "prof_support",       icon: "life-buoy" as const },
  ] as const;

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
            "Breathing my way back to center, one day at a time."
          </Text>
        </View>

        <View style={styles.statsRow}>
          {stats.map((stat) => (
            <GlassCard key={stat.labelKey} style={styles.statCard}>
              <Text style={[styles.statValue, { color: colors.gold }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{t(stat.labelKey)}</Text>
            </GlassCard>
          ))}
        </View>

        {/* Language selector */}
        <View style={styles.languageSection}>
          <SectionHeader title={t("prof_language_section")} />
          <LanguageSelector />
        </View>

        <View>
          <SectionHeader title={t("prof_quick_access")} />
          <View style={styles.menu}>
            {menuItems.map((item) => (
              <Pressable
                key={item.labelKey}
                onPress={"onPress" in item ? item.onPress : undefined}
                style={({ pressed }) => [
                  styles.menuRow,
                  { borderColor: colors.glassBorder, opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <View style={[styles.menuIcon, { backgroundColor: colors.accent }]}>
                  <Feather name={item.icon} size={16} color={colors.gold} />
                </View>
                <Text style={[styles.menuLabel, { color: colors.foreground }]}>{t(item.labelKey)}</Text>
                <Feather name="chevron-right" size={17} color={colors.mutedForeground} />
              </Pressable>
            ))}
          </View>
        </View>

        <Text style={[styles.footerNote, { color: colors.mutedForeground }]}>{t("prof_footer")}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 26 },
  profileHeader: { alignItems: "center", gap: 8 },
  avatar: { width: 76, height: 76, borderRadius: 38, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  avatarInitial: { fontFamily: "Inter_700Bold", fontSize: 28, color: "#141327" },
  name: { fontFamily: "Inter_700Bold", fontSize: 20 },
  intention: { fontFamily: "Inter_400Regular", fontStyle: "italic", fontSize: 13, textAlign: "center", paddingHorizontal: 30 },
  statsRow: { flexDirection: "row", gap: 12 },
  statCard: { flex: 1, alignItems: "center", gap: 4 },
  statValue: { fontFamily: "Inter_700Bold", fontSize: 19 },
  statLabel: { fontFamily: "Inter_400Regular", fontSize: 11 },
  languageSection: { gap: 0 },
  menu: { gap: 2 },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  menuIcon: { width: 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center" },
  menuLabel: { fontFamily: "Inter_500Medium", fontSize: 14.5, flex: 1 },
  footerNote: { fontFamily: "Inter_400Regular", fontSize: 11.5, textAlign: "center", lineHeight: 16, paddingHorizontal: 12 },
});
