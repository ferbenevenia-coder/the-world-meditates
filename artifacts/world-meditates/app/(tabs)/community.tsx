import { Feather } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CircleCard } from "@/components/CircleCard";
import { MatchCard } from "@/components/MatchCard";
import { SectionHeader } from "@/components/SectionHeader";
import { YogiCard } from "@/components/YogiCard";
import { useColors } from "@/hooks/useColors";
import { consciousMatches, wellnessCircles, yogis } from "@/constants/mockData";

type Tab = "circles" | "yogis" | "match";

const TABS: { id: Tab; label: string; icon: keyof typeof Feather.glyphMap }[] = [
  { id: "circles", label: "Circles", icon: "layers" },
  { id: "yogis", label: "Yogis & Meditators", icon: "users" },
  { id: "match", label: "Conscious Match", icon: "heart" },
];

export default function CommunityScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [activeTab, setActiveTab] = useState<Tab>("circles");
  const [joinedCircles, setJoinedCircles] = useState<Set<string>>(new Set());

  const toggleJoin = (id: string) => {
    setJoinedCircles((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const headerCopy = useMemo(() => {
    if (activeTab === "circles") {
      return { title: "Wellness Circles", subtitle: "Groups built around what moves you." };
    }
    if (activeTab === "yogis") {
      return { title: "Yogis & Meditators", subtitle: "Discover practitioners near and far." };
    }
    return { title: "Conscious Match", subtitle: "Meet people who are breathing in the same direction." };
  }, [activeTab]);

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
          <Text style={[styles.title, { color: colors.foreground }]}>Community</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            A global wellness family — conscious people, connected.
          </Text>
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
                <CircleCard
                  key={circle.id}
                  circle={circle}
                  joined={joinedCircles.has(circle.id)}
                  onJoin={() => toggleJoin(circle.id)}
                />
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
  screen: {
    flex: 1,
  },
  content: {
    gap: 22,
    paddingBottom: 40,
  },
  header: {
    gap: 6,
    paddingHorizontal: 20,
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
  tabRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 20,
  },
  tabButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
  },
  tabLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11.5,
  },
  hList: {
    paddingHorizontal: 20,
    gap: 12,
  },
});
