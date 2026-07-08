import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

type Practice = {
  icon: string;
  titleEN: string; titleES: string;
  descEN: string;  descES: string;
  durationEN: string; durationES: string;
};

const PRACTICES: Practice[] = [
  {
    icon: "wind",
    titleEN: "Breath after shock",       titleES: "Respiración después del impacto",
    descEN:  "A slow, gentle breathing practice to calm the nervous system after a traumatic event.",
    descES:  "Una práctica de respiración lenta y suave para calmar el sistema nervioso después de un evento traumático.",
    durationEN: "6 min", durationES: "6 min",
  },
  {
    icon: "anchor",
    titleEN: "Grief support",            titleES: "Acompañamiento en el duelo",
    descEN:  "A compassionate guided experience to sit with grief without being overwhelmed by it.",
    descES:  "Una experiencia guiada y compasiva para estar con el dolor sin ser desbordado por él.",
    durationEN: "12 min", durationES: "12 min",
  },
  {
    icon: "heart",
    titleEN: "Grounding after trauma",   titleES: "Anclaje después del trauma",
    descEN:  "Body-focused grounding to help you feel safe and present when trauma triggers arise.",
    descES:  "Anclaje en el cuerpo para ayudarte a sentirte seguro/a y presente cuando aparecen los disparadores.",
    durationEN: "8 min", durationES: "8 min",
  },
  {
    icon: "sun",
    titleEN: "Rebuilding inner light",   titleES: "Reconstruir la luz interior",
    descEN:  "A gentle visualization to reconnect with hope, warmth, and the possibility of renewal.",
    descES:  "Una visualización suave para reconectarte con la esperanza, el calor y la posibilidad de renovarte.",
    durationEN: "10 min", durationES: "10 min",
  },
  {
    icon: "moon",
    titleEN: "Rest after exhaustion",    titleES: "Descanso después del agotamiento",
    descEN:  "A restorative practice for when trauma has depleted your energy and you need deep rest.",
    descES:  "Una práctica restauradora para cuando el trauma agotó tu energía y necesitás un descanso profundo.",
    durationEN: "15 min", durationES: "15 min",
  },
];

export default function PostTraumaSupportScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { lang } = useLanguage();
  const es = lang === "es-ar";

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <LinearGradient colors={["#1E40AF", "#5B21B6"]} style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={12}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerIconWrap}>
          <Feather name="sun" size={48} color="rgba(255,255,255,0.9)" />
        </View>
        <Text style={styles.headerEyebrow}>
          {es ? "APOYO EMOCIONAL" : "EMOTIONAL SUPPORT"}
        </Text>
        <Text style={styles.headerTitle}>
          {es ? "Ayuda post-trauma" : "Post-Trauma Support"}
        </Text>
        <Text style={styles.headerSub}>
          {es
            ? "Prácticas de contención para atravesar una pérdida, una catástrofe o un evento traumático."
            : "Support practices for moving through loss, catastrophe, or traumatic events."}
        </Text>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Compassionate intro */}
        <View style={[styles.introCard, { backgroundColor: "rgba(96,165,250,0.1)", borderColor: "rgba(96,165,250,0.25)" }]}>
          <Text style={[styles.introText, { color: colors.foreground }]}>
            {es
              ? "Lo que atravesaste es real. Estas prácticas no reemplazan la ayuda profesional, pero pueden acompañarte cuando más lo necesitás."
              : "What you have been through is real. These practices do not replace professional help, but they can support you when you need it most."}
          </Text>
        </View>

        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          {es ? "PRÁCTICAS DE CONTENCIÓN" : "SUPPORT PRACTICES"}
        </Text>

        {PRACTICES.map((p) => (
          <View key={p.titleEN} style={[styles.practiceCard, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
            <View style={[styles.iconWrap, { backgroundColor: "rgba(96,165,250,0.15)" }]}>
              <Feather name={p.icon as any} size={22} color="#60A5FA" />
            </View>
            <View style={styles.practiceInfo}>
              <View style={styles.practiceHeader}>
                <Text style={[styles.practiceTitle, { color: colors.foreground }]}>
                  {es ? p.titleES : p.titleEN}
                </Text>
                <Text style={[styles.duration, { color: "#60A5FA" }]}>
                  {es ? p.durationES : p.durationEN}
                </Text>
              </View>
              <Text style={[styles.practiceDesc, { color: colors.mutedForeground }]}>
                {es ? p.descES : p.descEN}
              </Text>
              <Pressable style={[styles.startBtn, { borderColor: "#60A5FA" }]}>
                <Text style={[styles.startBtnText, { color: "#60A5FA" }]}>
                  {es ? "Comenzar práctica" : "Begin practice"}
                </Text>
                <Feather name="arrow-right" size={13} color="#60A5FA" />
              </Pressable>
            </View>
          </View>
        ))}

        {/* Disclaimer */}
        <View style={[styles.disclaimer, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
          <Feather name="alert-circle" size={14} color={colors.mutedForeground} style={{ marginTop: 1, flexShrink: 0 }} />
          <Text style={[styles.disclaimerText, { color: colors.mutedForeground }]}>
            {es
              ? "Este contenido es de apoyo emocional y no reemplaza la atención de un profesional de salud mental. Si estás en crisis, buscá ayuda especializada."
              : "This content is for emotional support and does not replace mental health professional care. If you are in crisis, please seek specialized help."}
          </Text>
        </View>

        <View style={[styles.notice, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
          <Feather name="info" size={14} color={colors.mutedForeground} style={{ marginTop: 1 }} />
          <Text style={[styles.noticeText, { color: colors.mutedForeground }]}>
            {es
              ? "Prototipo visual. El contenido real y revisado clínicamente estará en la versión final."
              : "Visual prototype. Real, clinically reviewed content will be in the final version."}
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
  headerSub:       { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 21, color: "rgba(255,255,255,0.75)" },
  content:         { paddingHorizontal: 20, paddingTop: 24, gap: 14 },
  introCard:       { borderRadius: 18, borderWidth: 1, padding: 18 },
  introText:       { fontFamily: "Inter_400Regular", fontSize: 14.5, lineHeight: 22, fontStyle: "italic" },
  sectionLabel:    { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2, marginTop: 4, marginBottom: -2 },
  practiceCard:    { borderRadius: 20, borderWidth: 1, padding: 18, flexDirection: "row", gap: 14 },
  iconWrap:        { width: 46, height: 46, borderRadius: 14, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  practiceInfo:    { flex: 1, gap: 6 },
  practiceHeader:  { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  practiceTitle:   { fontFamily: "Inter_600SemiBold", fontSize: 14.5, flex: 1 },
  duration:        { fontFamily: "Inter_600SemiBold", fontSize: 12 },
  practiceDesc:    { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 19 },
  startBtn:        { flexDirection: "row", alignItems: "center", gap: 5, alignSelf: "flex-start", paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1.5, marginTop: 2 },
  startBtnText:    { fontFamily: "Inter_600SemiBold", fontSize: 12.5 },
  disclaimer:      { borderRadius: 16, borderWidth: 1, padding: 14, flexDirection: "row", gap: 10 },
  disclaimerText:  { fontFamily: "Inter_400Regular", fontSize: 12.5, lineHeight: 18, flex: 1 },
  notice:          { borderRadius: 16, borderWidth: 1, padding: 14, flexDirection: "row", gap: 10 },
  noticeText:      { fontFamily: "Inter_400Regular", fontSize: 12.5, lineHeight: 18, flex: 1 },
});
