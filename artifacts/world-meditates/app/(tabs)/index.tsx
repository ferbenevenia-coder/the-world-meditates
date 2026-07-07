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
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: colors.orange }]}>THE WORLD MEDITATES</Text>
          <Text style={[styles.greeting, { color: colors.foreground }]}>{t("home_headline")}</Text>
        </View>

        {/* Breathing orb + live count */}
        <View style={styles.orbSection}>
          <BreathingOrb size={130} />
          <View style={styles.orbTextBlock}>
            <Text style={[styles.orbCount, { color: colors.foreground }]}>
              {globalStats.breathingNow.toLocaleString()}
            </Text>
            <Text style={[styles.orbLabel, { color: colors.mutedForeground }]}>
              {t("home_breathing_label")}
            </Text>
          </View>
        </View>

        {/* ── Four main cards ── */}
        <View style={styles.cardsStack}>
          {/* 1. Angels in Action — hot pink */}
          <CinematicCard
            title={t("card_angels_title")}
            subtitle={t("card_angels_sub")}
            icon="heart"
            gradient={["#FF4FA3", "#D4287E"]}
            textDark={false}
            onPress={() => router.push("/angels-in-action")}
            testID="card-angels-in-action"
          />

          {/* 2. SOS Calm — orange */}
          <CinematicCard
            title={t("card_sos_title")}
            subtitle={t("card_sos_sub")}
            icon="feather"
            gradient={["#FF4E1F", "#C8290A"]}
            textDark={false}
            onPress={() => router.push("/sos-calm")}
            testID="card-sos-calm"
          />

          {/* 3. Breathe with the World — gold */}
          <CinematicCard
            title={t("card_world_title")}
            subtitle={t("card_world_sub")}
            icon="globe"
            gradient={["#FFD21F", "#F0C000"]}
            textDark={true}
            onPress={() => router.push("/(tabs)/world")}
            testID="card-breathe-with-world"
          />

          {/* 4. Connect — aqua */}
          <CinematicCard
            title={t("card_connect_title")}
            subtitle={t("card_connect_sub")}
            icon="users"
            gradient={["#21D6C5", "#0DBDAE"]}
            textDark={true}
            onPress={() => router.push("/(tabs)/community")}
            testID="card-connect-vibrate"
          />
        </View>

        {/* Emotion check-in */}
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

        {/* Daily recommendation */}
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
  content: { paddingHorizontal: 20, gap: 30 },
  header: { gap: 8 },
  eyebrow: { fontFamily: "Inter_700Bold", fontSize: 12, letterSpacing: 2 },
  greeting: { fontFamily: "Inter_700Bold", fontSize: 30, lineHeight: 36, letterSpacing: -0.5 },
  orbSection: { alignItems: "center", gap: 16, paddingVertical: 4 },
  orbTextBlock: { alignItems: "center", gap: 3 },
  orbCount: { fontFamily: "Inter_700Bold", fontSize: 24 },
  orbLabel: { fontFamily: "Inter_400Regular", fontSize: 13 },
  cardsStack: { gap: 14 },
  emotionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
});
