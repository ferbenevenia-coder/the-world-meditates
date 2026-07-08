import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

type Pearl = {
  en: { quote: string; source: string; reflection: string };
  es: { quote: string; source: string; reflection: string };
  color: string;
};

const PEARLS: Pearl[] = [
  {
    en: {
      quote: "The present moment is the only moment available to us, and it is the door to all moments.",
      source: "Thich Nhat Hanh",
      reflection: "When we breathe consciously, we return home — to the only place that truly exists: now.",
    },
    es: {
      quote: "El momento presente es el único momento disponible para nosotros, y es la puerta a todos los momentos.",
      source: "Thich Nhat Hanh",
      reflection: "Cuando respiramos conscientemente, volvemos a casa — al único lugar que realmente existe: el ahora.",
    },
    color: "#6D28D9",
  },
  {
    en: {
      quote: "Silence is not the absence of something but the presence of everything.",
      source: "Ancient wisdom",
      reflection: "In stillness you will find not emptiness, but a fullness that the mind cannot manufacture.",
    },
    es: {
      quote: "El silencio no es la ausencia de algo, sino la presencia de todo.",
      source: "Sabiduría ancestral",
      reflection: "En el silencio no encontrarás vacío, sino una plenitud que la mente no puede fabricar.",
    },
    color: "#7C3AED",
  },
  {
    en: {
      quote: "You are the sky. Everything else — it's just the weather.",
      source: "Pema Chödrön",
      reflection: "Emotions pass like clouds. The awareness that watches them never changes, never suffers.",
    },
    es: {
      quote: "Vos sos el cielo. Todo lo demás — es solo el clima.",
      source: "Pema Chödrön",
      reflection: "Las emociones pasan como nubes. La conciencia que las observa nunca cambia, nunca sufre.",
    },
    color: "#4338CA",
  },
  {
    en: {
      quote: "The wound is the place where the Light enters you.",
      source: "Rumi",
      reflection: "What breaks us open allows something sacred to move through. Pain and grace arrive at the same door.",
    },
    es: {
      quote: "La herida es el lugar por donde entra la Luz en vos.",
      source: "Rumi",
      reflection: "Lo que nos abre permite que algo sagrado fluya a través nuestro. El dolor y la gracia llegan por la misma puerta.",
    },
    color: "#D97706",
  },
  {
    en: {
      quote: "Breath is the bridge which connects life to consciousness.",
      source: "Thich Nhat Hanh",
      reflection: "Every inhale is an invitation to arrive. Every exhale is the practice of letting go.",
    },
    es: {
      quote: "La respiración es el puente que conecta la vida con la conciencia.",
      source: "Thich Nhat Hanh",
      reflection: "Cada inhalación es una invitación a llegar. Cada exhalación es la práctica de soltar.",
    },
    color: "#0891B2",
  },
  {
    en: {
      quote: "When you realize there is nothing lacking, the whole world belongs to you.",
      source: "Lao Tzu",
      reflection: "Sufficiency is not a destination. It is a way of seeing — available right now, in exactly this moment.",
    },
    es: {
      quote: "Cuando te das cuenta de que nada falta, el mundo entero te pertenece.",
      source: "Lao Tzu",
      reflection: "La suficiencia no es un destino. Es una forma de ver — disponible ahora mismo, en exactamente este momento.",
    },
    color: "#15803D",
  },
  {
    en: {
      quote: "Peace. It does not mean to be in a place where there is no noise, trouble or hard work. It means to be in the midst of those things and still be calm in your heart.",
      source: "Unknown",
      reflection: "Inner peace is not found in perfect conditions — it is cultivated right here, within the mess of ordinary life.",
    },
    es: {
      quote: "Paz. No significa estar en un lugar donde no hay ruido, problemas o esfuerzo. Significa estar en medio de todo eso y seguir tranquilo/a en tu corazón.",
      source: "Desconocido",
      reflection: "La paz interior no se encuentra en condiciones perfectas — se cultiva aquí mismo, en medio del desorden de la vida cotidiana.",
    },
    color: "#0F766E",
  },
];

const BREATHING_TIPS: { en: string; es: string; label: string }[] = [
  {
    label: "4-7-8",
    en: "Inhale for 4 counts, hold for 7, exhale slowly for 8. Calms the nervous system instantly.",
    es: "Inhalá 4 tiempos, sostené 7, exhalá lentamente 8. Calma el sistema nervioso al instante.",
  },
  {
    label: "Box",
    en: "4 in · 4 hold · 4 out · 4 hold. Used by Navy SEALs to control stress under pressure.",
    es: "4 adentro · 4 sostener · 4 afuera · 4 sostener. Usado por Navy SEALs para controlar el estrés bajo presión.",
  },
  {
    label: "Coherent",
    en: "5 counts in, 5 counts out. Creates heart rate variability coherence — the state of optimal calm.",
    es: "5 tiempos adentro, 5 afuera. Crea coherencia en la variabilidad del ritmo cardíaco — el estado de calma óptima.",
  },
];

export default function SacredKnowledgeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { lang } = useLanguage();
  const es = lang === "es-ar";

  const [expandedPearl, setExpandedPearl] = useState<number | null>(null);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16, borderBottomColor: colors.glassBorder }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={12}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <View style={styles.headerText}>
          <Text style={[styles.headerLabel, { color: "#D97706" }]}>
            {es ? "SABIDURÍA" : "WISDOM"}
          </Text>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>
            {es ? "Conocimiento sagrado" : "Sacred Knowledge"}
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro */}
        <Text style={[styles.intro, { color: colors.mutedForeground }]}>
          {es
            ? "Perlas para el alma. Cada enseñanza es una invitación a detenerte, respirar y recordar quién sos."
            : "Pearls for the soul. Each teaching is an invitation to pause, breathe, and remember who you are."}
        </Text>

        {/* Section: Pearls */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          {es ? "🌸 Perlas del día" : "🌸 Today's Pearls"}
        </Text>

        {PEARLS.map((pearl, i) => {
          const content = es ? pearl.es : pearl.en;
          const isOpen = expandedPearl === i;
          return (
            <Pressable
              key={i}
              onPress={() => setExpandedPearl(isOpen ? null : i)}
              style={[styles.pearlCard, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}
            >
              <View style={[styles.pearlAccent, { backgroundColor: pearl.color }]} />
              <View style={styles.pearlBody}>
                <Text style={[styles.pearlQuote, { color: colors.foreground }]}>
                  "{content.quote}"
                </Text>
                <Text style={[styles.pearlSource, { color: pearl.color }]}>
                  — {content.source}
                </Text>
                {isOpen && (
                  <Text style={[styles.pearlReflection, { color: colors.mutedForeground }]}>
                    {content.reflection}
                  </Text>
                )}
                <Text style={[styles.pearlHint, { color: colors.glassBorder }]}>
                  {isOpen ? (es ? "Cerrar ▲" : "Close ▲") : (es ? "Reflexión ▼" : "Reflection ▼")}
                </Text>
              </View>
            </Pressable>
          );
        })}

        {/* Section: Breathing insights */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          {es ? "🌬️ Técnicas de respiración" : "🌬️ Breathing Techniques"}
        </Text>

        {BREATHING_TIPS.map((tip, i) => (
          <View
            key={i}
            style={[styles.tipCard, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}
          >
            <View style={styles.tipLabelRow}>
              <View style={[styles.tipBadge, { backgroundColor: "#6D28D9" }]}>
                <Text style={styles.tipBadgeText}>{tip.label}</Text>
              </View>
              <Text style={[styles.tipText, { color: colors.foreground }]}>
                {es ? tip.es : tip.en}
              </Text>
            </View>
          </View>
        ))}

        {/* Section: Daily inspiration */}
        <View style={[styles.inspirationCard, { borderColor: "#D97706" }]}>
          <Text style={[styles.inspirationLabel, { color: "#D97706" }]}>
            {es ? "✨ INSPIRACIÓN DE HOY" : "✨ TODAY'S INSPIRATION"}
          </Text>
          <Text style={[styles.inspirationText, { color: colors.foreground }]}>
            {es
              ? "El mundo medita contigo. En este momento, millones de personas respiran con intención. Tu práctica se une a la de todos ellos."
              : "The world meditates with you. Right now, millions of people are breathing with intention. Your practice joins with all of theirs."}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen:              { flex: 1 },
  header:              { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 20, paddingBottom: 18, borderBottomWidth: StyleSheet.hairlineWidth },
  backBtn:             { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  headerText:          { gap: 2 },
  headerLabel:         { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2 },
  headerTitle:         { fontFamily: "Inter_700Bold", fontSize: 22, letterSpacing: -0.3 },
  scroll:              { paddingHorizontal: 20, paddingTop: 24, gap: 14 },
  intro:               { fontFamily: "Inter_400Regular", fontSize: 15, lineHeight: 23, marginBottom: 8 },
  sectionTitle:        { fontFamily: "Inter_700Bold", fontSize: 17, letterSpacing: -0.2, marginTop: 8 },
  pearlCard:           { flexDirection: "row", borderRadius: 18, borderWidth: 1, overflow: "hidden" },
  pearlAccent:         { width: 5 },
  pearlBody:           { flex: 1, padding: 18, gap: 8 },
  pearlQuote:          { fontFamily: "Inter_400Regular", fontSize: 15, lineHeight: 23, fontStyle: "italic" },
  pearlSource:         { fontFamily: "Inter_700Bold", fontSize: 13, letterSpacing: 0.2 },
  pearlReflection:     { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 21, marginTop: 4 },
  pearlHint:           { fontFamily: "Inter_500Medium", fontSize: 12, marginTop: 4 },
  tipCard:             { borderRadius: 16, borderWidth: 1, padding: 16 },
  tipLabelRow:         { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  tipBadge:            { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  tipBadgeText:        { fontFamily: "Inter_700Bold", fontSize: 12, color: "#fff" },
  tipText:             { flex: 1, fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 21 },
  inspirationCard:     { borderRadius: 20, borderWidth: 1.5, padding: 22, gap: 10, marginTop: 8 },
  inspirationLabel:    { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2 },
  inspirationText:     { fontFamily: "Inter_400Regular", fontSize: 15, lineHeight: 24 },
});
