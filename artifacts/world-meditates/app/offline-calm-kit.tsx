import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

type Practice = {
  icon: string;
  titleEN: string; titleES: string;
  descEN: string;  descES: string;
  durationEN: string; durationES: string;
  accent: string;
};

const PRACTICES: Practice[] = [
  {
    icon: "wind",
    titleEN: "Anti-Panic Breathing",   titleES: "Respiración anti-pánico",
    descEN:  "4-2-6 breath cycle that activates the parasympathetic nervous system and lowers heart rate in minutes.",
    descES:  "Ciclo de respiración 4-2-6 que activa el sistema nervioso parasimpático y reduce el ritmo cardíaco en minutos.",
    durationEN: "5 min", durationES: "5 min", accent: "#F59E0B",
  },
  {
    icon: "anchor",
    titleEN: "Grounding Practice",    titleES: "Práctica de anclaje",
    descEN:  "5-4-3-2-1 sensory grounding to bring you back to the present moment when anxiety peaks.",
    descES:  "Anclaje sensorial 5-4-3-2-1 para volverte al momento presente cuando la ansiedad llega a su pico.",
    durationEN: "4 min", durationES: "4 min", accent: "#D97706",
  },
  {
    icon: "heart",
    titleEN: "Emotional First Aid",   titleES: "Primeros auxilios emocionales",
    descEN:  "Step-by-step emotional containment for moments of overwhelm, loss, or shock.",
    descES:  "Contención emocional paso a paso para momentos de desborde, pérdida o impacto.",
    durationEN: "8 min", durationES: "8 min", accent: "#F59E0B",
  },
  {
    icon: "moon",
    titleEN: "Crisis Calm Meditation", titleES: "Meditación calma en crisis",
    descEN:  "A short guided meditation designed for moments of extreme stress — even if you've never meditated before.",
    descES:  "Una meditación guiada breve diseñada para momentos de estrés extremo — incluso si nunca meditaste.",
    durationEN: "7 min", durationES: "7 min", accent: "#D97706",
  },
];

export default function OfflineCalmKitScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { lang } = useLanguage();
  const es = lang === "es-ar";
  const [started, setStarted] = useState<string | null>(null);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <LinearGradient colors={["#92400E", "#1E3A5F"]} style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={12}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerIconWrap}>
          <Feather name="shield" size={48} color="rgba(255,255,255,0.9)" />
        </View>
        <Text style={styles.headerEyebrow}>
          {es ? "SIEMPRE DISPONIBLE" : "ALWAYS AVAILABLE"}
        </Text>
        <Text style={styles.headerTitle}>
          {es ? "Kit de calma offline" : "Offline Calm Kit"}
        </Text>
        <Text style={styles.headerSub}>
          {es
            ? "Meditación anti-pánico y primeros auxilios emocionales guardados en tu teléfono — funciona sin internet."
            : "Anti-panic meditation and emotional first aid stored on your phone — works without internet."}
        </Text>

        {/* Offline badge */}
        <View style={styles.offlineBadge}>
          <Feather name="wifi-off" size={13} color="#F59E0B" />
          <Text style={styles.offlineBadgeText}>
            {es ? "Funciona sin internet" : "Works without internet"}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          {es ? "PRÁCTICAS GUARDADAS" : "SAVED PRACTICES"}
        </Text>

        {PRACTICES.map((p) => {
          const id = p.titleEN;
          const isActive = started === id;
          return (
            <View key={id} style={[styles.practiceCard, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
              <View style={[styles.practiceLeft, { borderLeftColor: p.accent }]}>
                <View style={[styles.iconWrap, { backgroundColor: `${p.accent}22` }]}>
                  <Feather name={p.icon as any} size={22} color={p.accent} />
                </View>
                <View style={styles.practiceText}>
                  <Text style={[styles.practiceTitle, { color: colors.foreground }]}>
                    {es ? p.titleES : p.titleEN}
                  </Text>
                  <Text style={[styles.practiceMeta, { color: p.accent }]}>
                    {es ? p.durationES : p.durationEN}
                  </Text>
                  <Text style={[styles.practiceDesc, { color: colors.mutedForeground }]}>
                    {es ? p.descES : p.descEN}
                  </Text>
                </View>
              </View>
              <Pressable
                onPress={() => setStarted(isActive ? null : id)}
                style={[styles.startBtn, { backgroundColor: isActive ? p.accent : "transparent", borderColor: p.accent }]}
              >
                <Text style={[styles.startBtnText, { color: isActive ? "#fff" : p.accent }]}>
                  {isActive ? (es ? "Pausar" : "Pause") : (es ? "Iniciar" : "Start")}
                </Text>
              </Pressable>
            </View>
          );
        })}

        <View style={[styles.notice, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
          <Feather name="info" size={14} color={colors.mutedForeground} style={{ marginTop: 1 }} />
          <Text style={[styles.noticeText, { color: colors.mutedForeground }]}>
            {es
              ? "Prototipo visual. La descarga offline real estará disponible en la versión final de la app."
              : "Visual prototype. Real offline download will be available in the final version of the app."}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen:          { flex: 1 },
  header:          { paddingHorizontal: 24, paddingBottom: 32 },
  backBtn:         { alignSelf: "flex-start", marginBottom: 20 },
  headerIconWrap:  { alignSelf: "flex-start", marginBottom: 16 },
  headerEyebrow:   { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2, color: "rgba(255,255,255,0.6)", marginBottom: 6 },
  headerTitle:     { fontFamily: "Inter_700Bold", fontSize: 28, lineHeight: 34, letterSpacing: -0.4, color: "#fff", marginBottom: 10 },
  headerSub:       { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 21, color: "rgba(255,255,255,0.75)", marginBottom: 16 },
  offlineBadge:    { flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", backgroundColor: "rgba(245,158,11,0.18)", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: "rgba(245,158,11,0.4)" },
  offlineBadgeText:{ fontFamily: "Inter_600SemiBold", fontSize: 12, color: "#F59E0B" },
  content:         { paddingHorizontal: 20, paddingTop: 28, gap: 14 },
  sectionLabel:    { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2, marginTop: 4, marginBottom: -2 },
  practiceCard:    { borderRadius: 20, borderWidth: 1, padding: 18, gap: 14 },
  practiceLeft:    { flexDirection: "row", gap: 14, borderLeftWidth: 3, paddingLeft: 14, borderRadius: 2 },
  iconWrap:        { width: 46, height: 46, borderRadius: 14, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  practiceText:    { flex: 1, gap: 4 },
  practiceTitle:   { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  practiceMeta:    { fontFamily: "Inter_600SemiBold", fontSize: 12 },
  practiceDesc:    { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 19 },
  startBtn:        { alignSelf: "flex-end", paddingHorizontal: 20, paddingVertical: 9, borderRadius: 20, borderWidth: 1.5 },
  startBtnText:    { fontFamily: "Inter_600SemiBold", fontSize: 13 },
  notice:          { borderRadius: 16, borderWidth: 1, padding: 14, flexDirection: "row", gap: 10, marginTop: 4 },
  noticeText:      { fontFamily: "Inter_400Regular", fontSize: 12.5, lineHeight: 18, flex: 1 },
});
