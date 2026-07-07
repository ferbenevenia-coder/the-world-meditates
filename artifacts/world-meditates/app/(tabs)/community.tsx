import { Feather } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CircleCard } from "@/components/CircleCard";
import { MatchCard } from "@/components/MatchCard";
import { SectionHeader } from "@/components/SectionHeader";
import { YogiCard } from "@/components/YogiCard";
import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import { consciousMatches, wellnessCircles, yogis } from "@/constants/mockData";

type Tab = "circles" | "yogis" | "match";

export default function CommunityScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [activeTab, setActiveTab] = useState<Tab>("circles");
  const [joinedCircles, setJoinedCircles] = useState<Set<string>>(new Set());

  const TABS: { id: Tab; label: string; icon: keyof typeof Feather.glyphMap }[] = [
    { id: "circles", label: t("comm_tab_circles"), icon: "layers" },
    { id: "yogis",   label: t("comm_tab_yogis"),   icon: "users" },
    { id: "match",   label: t("comm_tab_match"),   icon: "heart" },
  ];

  const toggleJoin = (id: string) => {
    setJoinedCircles((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const headerCopy = useMemo(() => {
    if (activeTab === "circles") return { title: t("comm_circles_title"), subtitle: t("comm_circles_sub") };
    if (activeTab === "yogis")   return { title: t("comm_yogis_title"),   subtitle: t("comm_yogis_sub") };
    return { title: t("comm_match_title"), subtitle: t("comm_match_sub") };
  }, [activeTab, t]);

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
          <Text style={[styles.title, { color: colors.foreground }]}>{t("comm_title")}</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>{t("comm_sub")}</Text>
        </View>

        <View style={styles.tabRow}>
          {TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <Pressable
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={[
                  styles.tabButton,
                  {
                    backgroundColor: active ? colors.gold : colors.glass,
                    borderColor: active ? colors.gold : colors.glassBorder,
                  },
                ]}
              >
                <Feather name={tab.icon} size={13} color={active ? colors.primaryForeground : colors.mutedForeground} />
                <Text style={[styles.tabLabel, { color: active ? colors.primaryForeground : colors.mutedForeground }]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View>
          <SectionHeader title={headerCopy.title} subtitle={headerCopy.subtitle} />

          {activeTab === "circles" ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
              {wellnessCircles.map((circle) => (
                <CircleCard key={circle.id} circle={circle} joined={joinedCircles.has(circle.id)} onJoin={() => toggleJoin(circle.id)} />
              ))}
            </ScrollView>
          ) : null}

          {activeTab === "yogis" ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
              {yogis.map((yogi) => (
                <YogiCard key={yogi.id} yogi={yogi} />
              ))}
            </ScrollView>
          ) : null}

          {activeTab === "match" ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
              {consciousMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </ScrollView>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { gap: 22, paddingBottom: 40 },
  header: { gap: 6, paddingHorizontal: 20 },
  title: { fontFamily: "Inter_700Bold", fontSize: 26 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 13.5, lineHeight: 19 },
  tabRow: { flexDirection: "row", gap: 8, paddingHorizontal: 20 },
  tabButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
  },
  tabLabel: { fontFamily: "Inter_600SemiBold", fontSize: 11.5 },
  hList: { paddingHorizontal: 20, gap: 12 },
});
