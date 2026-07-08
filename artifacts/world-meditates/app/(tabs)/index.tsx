import { router } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CinematicCard } from "@/components/CinematicCard";
import { EmotionCluster } from "@/components/EmotionCluster";
import { MeditationCard } from "@/components/MeditationCard";
import { SectionHeader } from "@/components/SectionHeader";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import { dailyRecommendation } from "@/constants/mockData";

export default function HomeScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";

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

        {/* Emotion avatar cluster — replaces the breathing orb */}
        <EmotionCluster />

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

        {/* ── Five new feature cards ── */}
        <View style={styles.cardsStack}>
          {/* 5. Healing Frequencies — violet / blue */}
          <CinematicCard
            title={t("card_freq_title")}
            subtitle={t("card_freq_sub")}
            icon="headphones"
            gradient={["#7C3AED", "#1D4ED8"]}
            textDark={false}
            onPress={() => router.push("/healing-frequencies")}
          />

          {/* 6. Wellness Match — hot pink / violet */}
          <CinematicCard
            title={t("card_wmatch_title")}
            subtitle={t("card_wmatch_sub")}
            icon="zap"
            gradient={["#EC4899", "#A855F7"]}
            textDark={false}
            onPress={() => router.push("/wellness-match")}
          />

          {/* 7. Offline Calm Kit — amber / deep navy */}
          <CinematicCard
            title={t("card_offline_title")}
            subtitle={t("card_offline_sub")}
            icon="shield"
            gradient={["#F59E0B", "#B45309"]}
            textDark={false}
            onPress={() => router.push("/offline-calm-kit")}
          />

          {/* 8. Post-Trauma Support — sky blue / indigo */}
          <CinematicCard
            title={t("card_trauma_title")}
            subtitle={t("card_trauma_sub")}
            icon="sun"
            gradient={["#60A5FA", "#818CF8"]}
            textDark={false}
            onPress={() => router.push("/post-trauma-support")}
          />

          {/* 9. Upcoming Events — emerald / teal */}
          <CinematicCard
            title={t("card_events_title")}
            subtitle={t("card_events_sub")}
            icon="calendar"
            gradient={["#34D399", "#0891B2"]}
            textDark={false}
            onPress={() => router.push("/upcoming-events")}
          />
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
  header: { gap: 8, alignItems: "center" },
  eyebrow: { fontFamily: "Inter_700Bold", fontSize: 12, letterSpacing: 2, textAlign: "center" },
  greeting: { fontFamily: "Inter_700Bold", fontSize: 30, lineHeight: 36, letterSpacing: -0.5, textAlign: "center" },
  cardsStack: { gap: 14 },
});
