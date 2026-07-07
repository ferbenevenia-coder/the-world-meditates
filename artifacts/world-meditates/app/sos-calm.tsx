import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BreathingOrb } from "@/components/BreathingOrb";
import { GlassCard } from "@/components/GlassCard";
import { PillButton } from "@/components/PillButton";
import { useLanguage } from "@/context/LanguageContext";
import type { TranslationKey } from "@/constants/translations";

type BreathPhaseKey = {
  labelKey: TranslationKey;
  seconds: number;
};

const BREATH_PHASES: BreathPhaseKey[] = [
  { labelKey: "sos_phase_inhale", seconds: 4 },
  { labelKey: "sos_phase_hold",   seconds: 2 },
  { labelKey: "sos_phase_exhale", seconds: 6 },
];

type GroundingStep = { count: string; senseKey: TranslationKey };

const GROUNDING_STEPS: GroundingStep[] = [
  { count: "5", senseKey: "sos_ground_see"   },
  { count: "4", senseKey: "sos_ground_touch" },
  { count: "3", senseKey: "sos_ground_hear"  },
  { count: "2", senseKey: "sos_ground_smell" },
  { count: "1", senseKey: "sos_ground_taste" },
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
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [breathingActive, setBreathingActive] = useState(false);
  const { phase, secondsLeft, totalElapsed } = useBreathCycle(breathingActive);
  const done = breathingActive && totalElapsed >= 60;

  const breatheLabel = breathingActive
    ? done ? t("sos_breathe_again") : t("sos_breathe_active")
    : t("sos_breathe_cta");

  return (
    <LinearGradient
      colors={["#12082A", "#2A1850", "#4A2A5E"]}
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
            <Feather name="x" size={20} color="#F7F1E3" />
          </Pressable>
        </View>

        <View style={styles.header}>
          <Text style={styles.eyebrow}>{t("sos_title")}</Text>
          <Text style={styles.title}>{t("sos_headline")}</Text>
          <Text style={styles.lead}>{t("sos_lead")}</Text>
        </View>

        <View style={styles.breatheSection}>
          <BreathingOrb size={200} colorsOverride={["#F5D5B8", "#E8A87C"]} running={breathingActive} />
          {breathingActive ? (
            <View style={styles.breathTextBlock}>
              <Text style={styles.phaseLabel}>{done ? t("sos_well_done") : t(phase.labelKey)}</Text>
              {!done ? <Text style={styles.phaseCountdown}>{secondsLeft}</Text> : null}
              <Text style={styles.phaseHint}>
                {done ? t("sos_not_alone") : t("sos_follow_light")}
              </Text>
            </View>
          ) : (
            <Text style={styles.breatheHint}>{t("sos_breathe_hint")}</Text>
          )}
          <PillButton
            label={breatheLabel}
            icon="feather"
            onPress={() => setBreathingActive((prev) => (done ? false : !prev))}
            testID="breathe-with-me-button"
          />
        </View>

        <GlassCard style={styles.card}>
          <Text style={styles.cardTitle}>{t("sos_ground_title")}</Text>
          <Text style={styles.cardSubtitle}>{t("sos_ground_sub")}</Text>
          <View style={styles.groundingList}>
            {GROUNDING_STEPS.map((step) => (
              <View key={step.senseKey} style={styles.groundingRow}>
                <View style={styles.groundingBadge}>
                  <Text style={styles.groundingCount}>{step.count}</Text>
                </View>
                <Text style={styles.groundingText}>{t(step.senseKey)}</Text>
              </View>
            ))}
          </View>
        </GlassCard>

        <GlassCard style={styles.card}>
          <View style={styles.offlineRow}>
            <View style={styles.offlineIcon}>
              <Feather name="download" size={17} color="#EDD8A0" />
            </View>
            <View style={styles.offlineText}>
              <Text style={styles.cardTitle}>{t("sos_offline_title")}</Text>
              <Text style={styles.cardSubtitle}>{t("sos_offline_sub")}</Text>
            </View>
          </View>
          <PillButton label={t("sos_offline_play")} icon="play" variant="outline" />
        </GlassCard>

        <View style={styles.messageBlock}>
          <Text style={styles.messageText}>{t("sos_message")}</Text>
        </View>

        <Text style={styles.disclaimer}>{t("sos_disclaimer")}</Text>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 22, gap: 26 },
  topRow: { flexDirection: "row", justifyContent: "flex-end" },
  backButton: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.10)",
    alignItems: "center", justifyContent: "center",
  },
  header: { gap: 10 },
  eyebrow: { fontFamily: "Inter_600SemiBold", fontSize: 11.5, letterSpacing: 1.6, color: "#EDD8A0" },
  title: { fontFamily: "Inter_700Bold", fontSize: 26, lineHeight: 33, color: "#F7F1E3" },
  lead: { fontFamily: "Inter_500Medium", fontSize: 15, color: "rgba(247,241,227,0.82)" },
  breatheSection: { alignItems: "center", gap: 14, paddingVertical: 10 },
  breatheHint: { fontFamily: "Inter_400Regular", fontSize: 13, color: "rgba(247,241,227,0.70)" },
  breathTextBlock: { alignItems: "center", gap: 2 },
  phaseLabel: { fontFamily: "Inter_700Bold", fontSize: 20, color: "#F7F1E3" },
  phaseCountdown: { fontFamily: "Inter_700Bold", fontSize: 34, color: "#EDD8A0" },
  phaseHint: { fontFamily: "Inter_400Regular", fontSize: 12.5, color: "rgba(247,241,227,0.70)" },
  card: { gap: 14, backgroundColor: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.12)" },
  cardTitle: { fontFamily: "Inter_600SemiBold", fontSize: 16, color: "#F7F1E3" },
  cardSubtitle: { fontFamily: "Inter_400Regular", fontSize: 12.5, lineHeight: 18, color: "rgba(247,241,227,0.72)" },
  groundingList: { gap: 10 },
  groundingRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  groundingBadge: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center", justifyContent: "center",
  },
  groundingCount: { fontFamily: "Inter_700Bold", fontSize: 13, color: "#EDD8A0" },
  groundingText: { fontFamily: "Inter_400Regular", fontSize: 13.5, color: "#F7F1E3" },
  offlineRow: { flexDirection: "row", gap: 12, alignItems: "center" },
  offlineIcon: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center", justifyContent: "center",
  },
  offlineText: { flex: 1, gap: 3 },
  messageBlock: { alignItems: "center", paddingHorizontal: 10 },
  messageText: {
    fontFamily: "Inter_500Medium", fontStyle: "italic",
    fontSize: 14.5, textAlign: "center", lineHeight: 21, color: "#F7F1E3",
  },
  disclaimer: {
    fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 16,
    textAlign: "center", color: "rgba(247,241,227,0.50)", paddingHorizontal: 6,
  },
});
