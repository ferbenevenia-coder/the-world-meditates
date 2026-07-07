import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BreathingOrb } from "@/components/BreathingOrb";
import { CinematicCard } from "@/components/CinematicCard";
import { EmotionChip } from "@/components/EmotionChip";
import { MeditationCard } from "@/components/MeditationCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import { dailyRecommendation, emotions, globalStats } from "@/constants/mockData";

export default function HomeScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + (isWeb ? 67 : 24), paddingBottom: insets.bottom + (isWeb ? 118 : 110) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: colors.orange }]}>THE WORLD MEDITATES</Text>
          <Text style={[styles.greeting, { color: colors.foreground }]}>{t("home_headline")}</Text>
        </View>

        {/* ── Breathing orb counter ── */}
        <View style={styles.orbSection}>
          <BreathingOrb size={110} />
          <View style={styles.orbTextBlock}>
            <Text style={[styles.orbCount, { color: colors.foreground }]}>
              {globalStats.breathingNow.toLocaleString()}
            </Text>
            <Text style={[styles.orbLabel, { color: colors.mutedForeground }]}>
              {t("home_breathing_label")}
            </Text>
          </View>
        </View>

        {/* ── Four main path cards ── */}
        <View style={styles.cardsStack}>
          {/* 1. Angels in Action — aqua/teal: compassion, service */}
          <CinematicCard
            title={t("card_angels_title")}
            subtitle={t("card_angels_sub")}
            icon="heart"
            gradient={["#21D6C5", "#0DBDAE"]}
            textDark={true}
            onPress={() => router.push("/angels-in-action")}
            testID="card-angels-in-action"
          />

          {/* 2. SOS Calm — orange/coral: grounding, immediate */}
          <CinematicCard
            title={t("card_sos_home_title")}
            subtitle={t("card_sos_home_sub")}
            icon="feather"
            gradient={["#FF6B4A", "#FF4E1F"]}
            textDark={false}
            onPress={() => router.push("/sos-calm")}
            testID="card-sos-calm"
          />

          {/* 3. Breathe with the World — vivid yellow/gold from rebrand palette */}
          <CinematicCard
            title={t("card_world_title")}
            subtitle={t("card_world_sub")}
            icon="globe"
            gradient={["#FFD21F", "#F9B934"]}
            textDark={true}
            onPress={() => router.push("/(tabs)/world")}
            testID="card-breathe-with-world"
          />

          {/* 4. Connect — hot pink/violet: social, conscious */}
          <CinematicCard
            title={t("card_connect4_title")}
            subtitle={t("card_connect4_sub")}
            icon="users"
            gradient={["#FF4FA3", "#C0376A"]}
            textDark={false}
            onPress={() => router.push("/(tabs)/community")}
            testID="card-connect-people"
          />
        </View>

        {/* ── Emotional check-in ── */}
        <View>
          <SectionHeader title={t("home_howfeeling")} subtitle={t("home_howfeeling_sub")} />
          <View style={styles.emotionGrid}>
            {emotions.map((emotion) => (
              <EmotionChip
                key={emotion.id}
                emotion={emotion}
                selected={selectedEmotion === emotion.id}
                onPress={() => setSelectedEmotion(emotion.id)}
              />
            ))}
          </View>
        </View>

        {/* ── Today's recommendation ── */}
        <View>
          <SectionHeader title={t("home_today_rec")} subtitle={t("home_today_rec_sub")} />
          <MeditationCard meditation={dailyRecommendation} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 28 },
  header: { gap: 6 },
  eyebrow: { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2.2 },
  greeting: { fontFamily: "Inter_700Bold", fontSize: 28, lineHeight: 34, letterSpacing: -0.4 },
  orbSection: { flexDirection: "row", alignItems: "center", gap: 18 },
  orbTextBlock: { gap: 2 },
  orbCount: { fontFamily: "Inter_700Bold", fontSize: 22 },
  orbLabel: { fontFamily: "Inter_400Regular", fontSize: 12.5 },
  cardsStack: { gap: 12 },
  emotionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
});
