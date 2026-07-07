import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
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
          { paddingTop: insets.top + (isWeb ? 67 : 24), paddingBottom: insets.bottom + (isWeb ? 118 : 110) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: colors.orange }]}>THE WORLD MEDITATES</Text>
          <Text style={[styles.greeting, { color: colors.foreground }]}>
            Three ways to{"\n"}arrive today.
          </Text>
        </View>

        {/* Breathing orb + global counter */}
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

        {/* Three hero cards — bold solid colors */}
        <View style={styles.cardsStack}>
          <CinematicCard
            title="Meditate by Emotion"
            subtitle="Choose how you feel and receive the right meditation."
            icon="sun"
            gradient={["#FF4E1F", "#E03510"]}
            textDark={false}
            onPress={() => router.push("/(tabs)/meditate")}
            testID="card-meditate-by-emotion"
          />
          <CinematicCard
            title="Breathe with the World"
            subtitle="Join global meditations and feel millions breathing together."
            icon="globe"
            gradient={["#FFD21F", "#F0C000"]}
            textDark={true}
            onPress={() => router.push("/(tabs)/world")}
            testID="card-breathe-with-world"
          />
          <CinematicCard
            title="Connect & Serve"
            subtitle="Meet conscious people, join wellness circles, and help others."
            icon="heart"
            gradient={["#21D6C5", "#0DBDAE"]}
            textDark={true}
            onPress={() => router.push("/(tabs)/community")}
            testID="card-connect-serve"
          />
        </View>

        {/* Emotion check-in */}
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

        {/* Daily recommendation */}
        <View>
          <SectionHeader title="Today's Recommendation" subtitle="Chosen for this moment." />
          <MeditationCard meditation={dailyRecommendation} />
        </View>

        {/* SOS banner */}
        <Pressable onPress={() => router.push("/sos-calm")}>
          <GlassCard style={styles.sosBanner}>
            <View style={[styles.sosIconWrap, { backgroundColor: "rgba(255,78,31,0.16)" }]}>
              <Feather name="feather" size={18} color={colors.orange} />
            </View>
            <View style={styles.sosTextBlock}>
              <Text style={[styles.sosTitle, { color: colors.foreground }]}>
                Feeling overwhelmed right now?
              </Text>
              <Text style={[styles.sosSubtitle, { color: colors.mutedForeground }]}>
                SOS Calm is a safe space for immediate support.
              </Text>
            </View>
            <Feather name="arrow-right" size={18} color={colors.orange} />
          </GlassCard>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    paddingHorizontal: 20,
    gap: 30,
  },
  header: {
    gap: 8,
  },
  eyebrow: {
    fontFamily: "Inter_700Bold",
    fontSize: 12,
    letterSpacing: 2,
  },
  greeting: {
    fontFamily: "Inter_700Bold",
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.5,
  },
  orbSection: {
    alignItems: "center",
    gap: 16,
    paddingVertical: 4,
  },
  orbTextBlock: {
    alignItems: "center",
    gap: 3,
  },
  orbCount: {
    fontFamily: "Inter_700Bold",
    fontSize: 24,
  },
  orbLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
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
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  sosTextBlock: {
    flex: 1,
    gap: 3,
  },
  sosTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14.5,
  },
  sosSubtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 16,
  },
});
