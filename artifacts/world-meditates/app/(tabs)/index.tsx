import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BreathingOrb } from "@/components/BreathingOrb";
import { CinematicCard } from "@/components/CinematicCard";
import { EmotionChip } from "@/components/EmotionChip";
import { GlassCard } from "@/components/GlassCard";
import { MeditationCard } from "@/components/MeditationCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";
import { dailyRecommendation, emotions, globalStats } from "@/constants/mockData";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);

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
          <Text style={[styles.eyebrow, { color: colors.violetSoft }]}>THE WORLD MEDITATES</Text>
          <Text style={[styles.greeting, { color: colors.foreground }]}>
            Three ways to arrive today.
          </Text>
        </View>

        <View style={styles.orbSection}>
          <BreathingOrb size={130} />
          <View style={styles.orbTextBlock}>
            <Text style={[styles.orbCount, { color: colors.foreground }]}>
              {globalStats.breathingNow.toLocaleString()}
            </Text>
            <Text style={[styles.orbLabel, { color: colors.mutedForeground }]}>
              people breathing with you right now
            </Text>
          </View>
        </View>

        <View style={styles.cardsStack}>
          <CinematicCard
            title="Meditate by Emotion"
            subtitle="Choose how you feel and receive the right meditation."
            icon="sun"
            gradient={[colors.violet, colors.violetSoft]}
            onPress={() => router.push("/(tabs)/meditate")}
            testID="card-meditate-by-emotion"
          />
          <CinematicCard
            title="Breathe with the World"
            subtitle="Join global meditations and feel millions breathing together."
            icon="globe"
            gradient={[colors.dawnBlue, colors.violetSoft]}
            onPress={() => router.push("/(tabs)/world")}
            testID="card-breathe-with-world"
          />
          <CinematicCard
            title="Connect & Serve"
            subtitle="Meet conscious people, join wellness circles, and help others through Angels in Action."
            icon="heart"
            gradient={[colors.gold, colors.violet]}
            onPress={() => router.push("/(tabs)/community")}
            testID="card-connect-serve"
          />
        </View>

        <View>
          <SectionHeader title="How are you feeling?" subtitle="A quick check-in helps us guide you gently." />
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

        <View>
          <SectionHeader title="Today's Recommendation" subtitle="Chosen for this moment." />
          <MeditationCard meditation={dailyRecommendation} />
        </View>

        <GlassCard style={styles.sosBanner}>
          <View style={[styles.sosIconWrap, { backgroundColor: "rgba(232, 168, 124, 0.14)" }]}>
            <Feather name="feather" size={18} color={colors.sunrise} />
          </View>
          <View style={styles.sosTextBlock}>
            <Text style={[styles.sosTitle, { color: colors.foreground }]}>Feeling overwhelmed right now?</Text>
            <Text style={[styles.sosSubtitle, { color: colors.mutedForeground }]}>
              SOS Calm is a safe space for immediate support.
            </Text>
          </View>
          <Feather
            name="arrow-right"
            size={18}
            color={colors.gold}
            onPress={() => router.push("/sos-calm")}
          />
        </GlassCard>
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
    gap: 28,
  },
  header: {
    gap: 6,
  },
  eyebrow: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11.5,
    letterSpacing: 1.4,
  },
  greeting: {
    fontFamily: "Inter_700Bold",
    fontSize: 26,
    lineHeight: 32,
  },
  orbSection: {
    alignItems: "center",
    gap: 14,
    paddingVertical: 6,
  },
  orbTextBlock: {
    alignItems: "center",
    gap: 2,
  },
  orbCount: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
  },
  orbLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 12.5,
  },
  cardsStack: {
    gap: 14,
  },
  emotionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  sosBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  sosIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  sosTextBlock: {
    flex: 1,
    gap: 2,
  },
  sosTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14.5,
  },
  sosSubtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
});
