import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

type Freq = { hz: string; labelEN: string; labelES: string; descEN: string; descES: string; color: string };

const FREQS: Freq[] = [
  {
    hz: "432 Hz",
    labelEN: "Natural Harmony",
    labelES: "Armonía natural",
    descEN:
      "Tuned to the natural vibration of the universe. Listeners report a sense of deep calm, reduced anxiety, and a feeling of being in tune with nature.",
    descES:
      "Sintonizada con la vibración natural del universo. Quienes la escuchan sienten calma profunda, menos ansiedad y una sensación de conexión con la naturaleza.",
    color: "#7C3AED",
  },
  {
    hz: "528 Hz",
    labelEN: "Healing & Repair",
    labelES: "Sanación y reparación",
    descEN:
      "Known as the 'Love Frequency'. Associated with DNA repair, cellular regeneration, and deep emotional healing. Promotes inner peace and transformation.",
    descES:
      "Conocida como la 'Frecuencia del Amor'. Asociada con la reparación del ADN, la regeneración celular y la sanación emocional profunda.",
    color: "#2563EB",
  },
];

const SESSIONS = [
  { nameEN: "Deep Calm",        nameES: "Calma profunda",     durationEN: "12 min", durationES: "12 min", freq: "432 Hz" },
  { nameEN: "Morning Clarity",  nameES: "Claridad matutina",  durationEN: "8 min",  durationES: "8 min",  freq: "528 Hz" },
  { nameEN: "Sleep Drift",      nameES: "Transición al sueño",durationEN: "20 min", durationES: "20 min", freq: "432 Hz" },
  { nameEN: "Heart Opening",    nameES: "Apertura del corazón",durationEN: "10 min",durationES: "10 min", freq: "528 Hz" },
];

export default function HealingFrequenciesScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { lang } = useLanguage();
  const es = lang === "es-ar";
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient colors={["#4C1D95", "#1E3A8A"]} style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={12}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerIconWrap}>
          <Feather name="headphones" size={48} color="rgba(255,255,255,0.9)" />
        </View>
        <Text style={styles.headerEyebrow}>
          {es ? "BIENESTAR SONORO" : "SOUND WELLNESS"}
        </Text>
        <Text style={styles.headerTitle}>
          {es ? "Frecuencias sanadoras" : "Healing Frequencies"}
        </Text>
        <Text style={styles.headerSub}>
          {es
            ? "Meditá con sonidos científicamente estudiados que acompañan tu práctica y restauran tu centro."
            : "Meditate with scientifically studied sounds that support your practice and restore your center."}
        </Text>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Frequency cards */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          {es ? "LAS FRECUENCIAS" : "THE FREQUENCIES"}
        </Text>

        {FREQS.map((f) => (
          <View key={f.hz} style={[styles.freqCard, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
            <View style={[styles.freqTop, { borderColor: `${f.color}44` }]}>
              <View style={[styles.freqBadge, { backgroundColor: `${f.color}22` }]}>
                <Text style={[styles.freqHz, { color: f.color }]}>{f.hz}</Text>
              </View>
              <Text style={[styles.freqLabel, { color: colors.foreground }]}>
                {es ? f.labelES : f.labelEN}
              </Text>
            </View>
            <Text style={[styles.freqDesc, { color: colors.mutedForeground }]}>
              {es ? f.descES : f.descEN}
            </Text>
          </View>
        ))}

        {/* Sessions */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          {es ? "SESIONES DISPONIBLES" : "AVAILABLE SESSIONS"}
        </Text>

        {SESSIONS.map((s) => {
          const id = s.nameEN;
          const isPlaying = playing === id;
          return (
            <View key={id} style={[styles.sessionRow, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
              <View style={styles.sessionInfo}>
                <Text style={[styles.sessionName, { color: colors.foreground }]}>
                  {es ? s.nameES : s.nameEN}
                </Text>
                <View style={styles.sessionMeta}>
                  <Text style={[styles.sessionFreq, { color: "#7C3AED" }]}>{s.freq}</Text>
                  <Text style={[styles.sessionDot, { color: colors.mutedForeground }]}> · </Text>
                  <Text style={[styles.sessionDuration, { color: colors.mutedForeground }]}>
                    {es ? s.durationES : s.durationEN}
                  </Text>
                </View>
              </View>
              <Pressable
                onPress={() => setPlaying(isPlaying ? null : id)}
                style={[styles.playBtn, { backgroundColor: isPlaying ? "#7C3AED" : `${colors.glass}` }]}
              >
                <Feather name={isPlaying ? "pause" : "play"} size={18} color={isPlaying ? "#fff" : "#7C3AED"} />
              </Pressable>
            </View>
          );
        })}

        <View style={[styles.notice, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
          <Feather name="info" size={14} color={colors.mutedForeground} style={{ marginTop: 1 }} />
          <Text style={[styles.noticeText, { color: colors.mutedForeground }]}>
            {es
              ? "Este es un prototipo visual. El audio real estará disponible en la versión final de la app."
              : "This is a visual prototype. Real audio will be available in the final version of the app."}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen:         { flex: 1 },
  header:         { paddingHorizontal: 24, paddingBottom: 32 },
  backBtn:        { alignSelf: "flex-start", marginBottom: 20 },
  headerIconWrap: { alignSelf: "flex-start", marginBottom: 16, opacity: 0.9 },
  headerEyebrow:  { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2, color: "rgba(255,255,255,0.6)", marginBottom: 6 },
  headerTitle:    { fontFamily: "Inter_700Bold", fontSize: 28, lineHeight: 34, letterSpacing: -0.4, color: "#fff", marginBottom: 10 },
  headerSub:      { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 21, color: "rgba(255,255,255,0.75)" },
  content:        { paddingHorizontal: 20, paddingTop: 28, gap: 14 },
  sectionLabel:   { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2, marginTop: 4, marginBottom: -2 },
  freqCard:       { borderRadius: 20, borderWidth: 1, padding: 18, gap: 12 },
  freqTop:        { flexDirection: "row", alignItems: "center", gap: 14 },
  freqBadge:      { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14 },
  freqHz:         { fontFamily: "Inter_700Bold", fontSize: 20, letterSpacing: -0.5 },
  freqLabel:      { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  freqDesc:       { fontFamily: "Inter_400Regular", fontSize: 13.5, lineHeight: 20 },
  sessionRow:     { borderRadius: 16, borderWidth: 1, padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sessionInfo:    { flex: 1, gap: 4 },
  sessionName:    { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  sessionMeta:    { flexDirection: "row", alignItems: "center" },
  sessionFreq:    { fontFamily: "Inter_600SemiBold", fontSize: 12 },
  sessionDot:     { fontSize: 12 },
  sessionDuration:{ fontFamily: "Inter_400Regular", fontSize: 12 },
  playBtn:        { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", borderWidth: 1.5, borderColor: "#7C3AED" },
  notice:         { borderRadius: 16, borderWidth: 1, padding: 14, flexDirection: "row", gap: 10, marginTop: 4 },
  noticeText:     { fontFamily: "Inter_400Regular", fontSize: 12.5, lineHeight: 18, flex: 1 },
});
