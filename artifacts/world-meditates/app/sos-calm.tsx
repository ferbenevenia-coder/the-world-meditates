import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BreathingOrb } from "@/components/BreathingOrb";
import { GlassCard } from "@/components/GlassCard";
import { PillButton } from "@/components/PillButton";

const GROUNDING_STEPS = [
  { count: "5", sense: "things you can see" },
  { count: "4", sense: "things you can touch" },
  { count: "3", sense: "things you can hear" },
  { count: "2", sense: "things you can smell" },
  { count: "1", sense: "thing you can taste" },
];

const BREATH_PHASES: { label: string; seconds: number }[] = [
  { label: "Inhale", seconds: 4 },
  { label: "Hold", seconds: 2 },
  { label: "Exhale", seconds: 6 },
];

function useBreathCycle(active: boolean) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(BREATH_PHASES[0].seconds);
  const [totalElapsed, setTotalElapsed] = useState(0);

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setPhaseIndex((prevIndex) => (prevIndex + 1) % BREATH_PHASES.length);
          return BREATH_PHASES[(phaseIndex + 1) % BREATH_PHASES.length].seconds;
        }
        return prev - 1;
      });
      setTotalElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [active, phaseIndex]);

  return { phase: BREATH_PHASES[phaseIndex], secondsLeft, totalElapsed };
}

export default function SOSCalmScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [breathingActive, setBreathingActive] = useState(false);
  const { phase, secondsLeft, totalElapsed } = useBreathCycle(breathingActive);
  const done = breathingActive && totalElapsed >= 60;

  return (
    <LinearGradient
      colors={["#1B1233", "#3E2A4F", "#6B4A55"]}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.screen}
    >
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + (isWeb ? 67 : 24), paddingBottom: insets.bottom + (isWeb ? 60 : 40) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <Pressable onPress={() => router.back()} style={styles.backButton} testID="sos-back">
            <Feather name="x" size={20} color="#FBEFDD" />
          </Pressable>
        </View>

        <View style={styles.header}>
          <Text style={styles.eyebrow}>SOS CALM</Text>
          <Text style={styles.title}>Immediate emotional support{"\n"}when you feel overwhelmed</Text>
          <Text style={styles.lead}>When your mind feels too loud, start here.</Text>
        </View>

        <View style={styles.breatheSection}>
          <BreathingOrb size={200} colorsOverride={["#FFD9B8", "#FFB07A"]} running={breathingActive} />
          {breathingActive ? (
            <View style={styles.breathTextBlock}>
              <Text style={styles.phaseLabel}>{done ? "Well done" : phase.label}</Text>
              {!done ? <Text style={styles.phaseCountdown}>{secondsLeft}</Text> : null}
              <Text style={styles.phaseHint}>
                {done ? "Take one breath. You are not alone." : "Follow the light."}
              </Text>
            </View>
          ) : (
            <Text style={styles.breatheHint}>A 60-second guided breathing visual</Text>
          )}
          <PillButton
            label={breathingActive ? (done ? "Breathe Again" : "Breathing with you...") : "Breathe with me"}
            icon="feather"
            onPress={() => setBreathingActive((prev) => (done ? false : !prev))}
            testID="breathe-with-me-button"
          />
        </View>

        <GlassCard style={styles.card}>
          <Text style={styles.cardTitle}>Grounding Exercise</Text>
          <Text style={styles.cardSubtitle}>The 5-4-3-2-1 technique brings you back to the present.</Text>
          <View style={styles.groundingList}>
            {GROUNDING_STEPS.map((step) => (
              <View key={step.sense} style={styles.groundingRow}>
                <View style={styles.groundingBadge}>
                  <Text style={styles.groundingCount}>{step.count}</Text>
                </View>
                <Text style={styles.groundingText}>{step.sense}</Text>
              </View>
            ))}
          </View>
        </GlassCard>

        <GlassCard style={styles.card}>
          <View style={styles.offlineRow}>
            <View style={styles.offlineIcon}>
              <Feather name="download" size={17} color="#FBEFDD" />
            </View>
            <View style={styles.offlineText}>
              <Text style={styles.cardTitle}>Offline Emergency Meditation</Text>
              <Text style={styles.cardSubtitle}>
                A short, saved meditation you can play with no connection.
              </Text>
            </View>
          </View>
          <PillButton label="Play Offline Meditation" icon="play" variant="outline" />
        </GlassCard>

        <View style={styles.messageBlock}>
          <Text style={styles.messageText}>
            This space helps you calm your nervous system and return to the present moment.
          </Text>
        </View>

        <Text style={styles.disclaimer}>
          This space offers gentle, immediate support and is not a replacement for emergency services,
          medical care, or professional mental health support. If you are in danger, please contact your
          local emergency services.
        </Text>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    gap: 26,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    gap: 10,
  },
  eyebrow: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11.5,
    letterSpacing: 1.6,
    color: "#FFD9B8",
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 26,
    lineHeight: 33,
    color: "#FBEFDD",
  },
  lead: {
    fontFamily: "Inter_500Medium",
    fontSize: 15,
    color: "rgba(251,239,221,0.85)",
  },
  breatheSection: {
    alignItems: "center",
    gap: 14,
    paddingVertical: 10,
  },
  breatheHint: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: "rgba(251,239,221,0.75)",
  },
  breathTextBlock: {
    alignItems: "center",
    gap: 2,
  },
  phaseLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
    color: "#FBEFDD",
  },
  phaseCountdown: {
    fontFamily: "Inter_700Bold",
    fontSize: 34,
    color: "#FFD9B8",
  },
  phaseHint: {
    fontFamily: "Inter_400Regular",
    fontSize: 12.5,
    color: "rgba(251,239,221,0.75)",
  },
  card: {
    gap: 14,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderColor: "rgba(255,255,255,0.14)",
  },
  cardTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    color: "#FBEFDD",
  },
  cardSubtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 12.5,
    lineHeight: 18,
    color: "rgba(251,239,221,0.75)",
  },
  groundingList: {
    gap: 10,
  },
  groundingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  groundingBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
    justifyContent: "center",
  },
  groundingCount: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    color: "#FFD9B8",
  },
  groundingText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13.5,
    color: "#FBEFDD",
  },
  offlineRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  offlineIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
    justifyContent: "center",
  },
  offlineText: {
    flex: 1,
    gap: 3,
  },
  messageBlock: {
    alignItems: "center",
    paddingHorizontal: 10,
  },
  messageText: {
    fontFamily: "Inter_500Medium",
    fontStyle: "italic",
    fontSize: 14.5,
    textAlign: "center",
    lineHeight: 21,
    color: "#FBEFDD",
  },
  disclaimer: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    lineHeight: 16,
    textAlign: "center",
    color: "rgba(251,239,221,0.55)",
    paddingHorizontal: 6,
  },
});
