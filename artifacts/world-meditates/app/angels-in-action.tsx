import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassCard } from "@/components/GlassCard";
import { HelpRequestCard } from "@/components/HelpRequestCard";
import { PillButton } from "@/components/PillButton";
import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import { helpRequests } from "@/constants/mockData";

type Step = {
  num: number;
  en: { title: string; body: string };
  es: { title: string; body: string };
};

const HOW_IT_WORKS: Step[] = [
  {
    num: 1,
    en: { title: "You see a need", body: "Someone is cold, hungry, lost, needs emotional support, shelter, assistance, or care." },
    es: { title: "Ves una necesidad", body: "Alguien tiene frío, hambre, está perdido, necesita apoyo emocional, refugio, asistencia o cuidado." },
  },
  {
    num: 2,
    en: { title: "You report safely", body: "Take a photo of the place or situation, the app captures the location, you choose the type of help, and add a short note." },
    es: { title: "Reportás con cuidado", body: "Sacás una foto del lugar o la situación, la app toma la ubicación, elegís el tipo de ayuda y agregás una nota breve." },
  },
  {
    num: 3,
    en: { title: "The community sees it", body: "The request appears for nearby people, volunteers, NGOs, and verified members who may be able to assist." },
    es: { title: "La comunidad lo ve", body: "El pedido aparece para personas cercanas, voluntarios, ONGs y miembros verificados que puedan asistir." },
  },
  {
    num: 4,
    en: { title: "Help is activated", body: "Someone who can help may respond, share the request, or contact a local organization." },
    es: { title: "La ayuda se activa", body: "Quien pueda ayudar puede responder, compartir el pedido o contactar a una organización local." },
  },
];

export default function AngelsInActionScreen() {
  const colors = useColors();
  const { lang } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const es = lang === "es-ar";
  const [showRequests, setShowRequests] = useState(false);

  const handleShare      = () => Alert.alert(es ? "Prototipo" : "Prototype", es ? "En la app real, esto comparte el pedido con tu comunidad." : "In the full app, this shares the request with your community feed.");
  const handleContactOrg = () => Alert.alert(es ? "Prototipo" : "Prototype", es ? "En la app real, esto te conecta con una ONG o organización local." : "In the full app, this connects you with a local NGO or organization.");
  const handleICanHelp   = () => Alert.alert(es ? "Gracias" : "Thank you", es ? "Ayudá solo si es seguro. Este es un prototipo — no se envió ningún pedido real." : "Only help if it is safe. This is a prototype — no real request was sent.");

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + (isWeb ? 67 : 20), paddingBottom: insets.bottom + (isWeb ? 60 : 40) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Back */}
        <View style={styles.topRow}>
          <Pressable onPress={() => router.back()} style={[styles.backButton, { backgroundColor: colors.accent }]}>
            <Feather name="arrow-left" size={18} color={colors.foreground} />
          </Pressable>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.badge, { backgroundColor: colors.accent }]}>
            <Feather name="heart" size={22} color={colors.gold} />
          </View>
          <Text style={[styles.title, { color: colors.foreground }]}>
            {es ? "Ángeles en Acción" : "Angels in Action"}
          </Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            {es ? "Un gesto tuyo puede hacer la diferencia." : "One small gesture can make a difference."}
          </Text>
        </View>

        {/* Description */}
        <Text style={[styles.description, { color: colors.mutedForeground }]}>
          {es
            ? "Si ves a alguien que necesita ayuda —una persona con frío, con hambre, perdida, en situación de calle, en crisis o un animal que necesita cuidado— podés reportar la situación de forma simple y segura para que la comunidad pueda responder."
            : "If you see someone who needs help — someone who is cold, hungry, lost, homeless, in crisis, or an animal that needs care — you can safely and simply report the situation so the community can respond."}
        </Text>

        {/* Hero quote */}
        <GlassCard style={styles.heroQuote}>
          <Text style={[styles.heroQuoteText, { color: colors.foreground }]}>
            {es
              ? "\"No tenés que ser un héroe. A veces, el primer acto de ayuda es hacer visible lo que está pasando.\""
              : "\"You do not have to be a hero. Sometimes, the first act of help is making what is happening visible.\""}
          </Text>
        </GlassCard>

        {/* How it works */}
        <View style={styles.stepsSection}>
          <Text style={[styles.stepsTitle, { color: colors.foreground }]}>
            {es ? "Cómo funciona" : "How it works"}
          </Text>
          {HOW_IT_WORKS.map((step) => {
            const s = es ? step.es : step.en;
            return (
              <View key={step.num} style={[styles.stepRow, { borderColor: colors.glassBorder }]}>
                <View style={[styles.stepNum, { backgroundColor: colors.gold }]}>
                  <Text style={styles.stepNumText}>{step.num}</Text>
                </View>
                <View style={styles.stepBody}>
                  <Text style={[styles.stepTitle, { color: colors.foreground }]}>{s.title}</Text>
                  <Text style={[styles.stepText, { color: colors.mutedForeground }]}>{s.body}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Action buttons */}
        <PillButton
          label={es ? "Reportar una necesidad" : "Report a need"}
          icon="camera"
          onPress={() => router.push("/report-help")}
          testID="report-help-button"
        />
        <PillButton
          label={showRequests ? (es ? "Viendo pedidos cercanos" : "Viewing nearby requests") : (es ? "Ver pedidos cercanos" : "View nearby requests")}
          icon="map-pin"
          variant={showRequests ? "outline" : "solid"}
          onPress={() => setShowRequests((v) => !v)}
        />

        {/* Safety */}
        <GlassCard style={styles.safetyCard}>
          <Feather name="shield" size={16} color={colors.gold} />
          <Text style={[styles.safetyText, { color: colors.mutedForeground }]}>
            {es
              ? "Ayudá solo si es seguro. Si hay peligro inmediato, contactá a los servicios de emergencia locales."
              : "Help only if it is safe. If there is immediate danger, contact local emergency services."}
          </Text>
        </GlassCard>

        {/* Nearby requests */}
        {showRequests && (
          <View style={styles.requestsSection}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              {es ? "Pedidos cercanos" : "Nearby requests"}
            </Text>
            <View style={styles.requestList}>
              {helpRequests.map((request) => (
                <HelpRequestCard
                  key={request.id}
                  request={request}
                  onICanHelp={handleICanHelp}
                  onShare={handleShare}
                  onContactOrg={handleContactOrg}
                />
              ))}
            </View>
          </View>
        )}

        {/* Proto note */}
        <Text style={[styles.prototypeNote, { color: colors.mutedForeground }]}>
          {es
            ? "Prototipo visual de la red Ángeles en Acción — una capa humanitaria construida sobre el servicio y la compasión."
            : "Visual prototype of the Angels in Action network — a humanitarian layer built on service and compassion."}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen:         { flex: 1 },
  content:        { paddingHorizontal: 20, gap: 20 },
  topRow:         { flexDirection: "row" },
  backButton:     { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  header:         { alignItems: "center", gap: 8, paddingVertical: 6 },
  badge:          { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  title:          { fontFamily: "Inter_700Bold", fontSize: 24 },
  subtitle:       { fontFamily: "Inter_500Medium", fontSize: 14, textAlign: "center", lineHeight: 20, paddingHorizontal: 20 },
  description:    { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22, textAlign: "center", paddingHorizontal: 8 },
  heroQuote:      { paddingVertical: 18, paddingHorizontal: 20 },
  heroQuoteText:  { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22, textAlign: "center", fontStyle: "italic" },
  stepsSection:   { gap: 12 },
  stepsTitle:     { fontFamily: "Inter_700Bold", fontSize: 17, letterSpacing: -0.2, marginBottom: 4 },
  stepRow:        { flexDirection: "row", alignItems: "flex-start", gap: 14, paddingBottom: 12, borderBottomWidth: StyleSheet.hairlineWidth },
  stepNum:        { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center", marginTop: 2 },
  stepNumText:    { fontFamily: "Inter_700Bold", fontSize: 13, color: "#141327" },
  stepBody:       { flex: 1, gap: 3 },
  stepTitle:      { fontFamily: "Inter_600SemiBold", fontSize: 14 },
  stepText:       { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 19 },
  safetyCard:     { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  safetyText:     { flex: 1, fontFamily: "Inter_400Regular", fontSize: 12, lineHeight: 17 },
  requestsSection:{ gap: 14 },
  sectionTitle:   { fontFamily: "Inter_600SemiBold", fontSize: 17 },
  requestList:    { gap: 14 },
  prototypeNote:  { fontFamily: "Inter_400Regular", fontSize: 11.5, textAlign: "center", lineHeight: 16, paddingHorizontal: 10 },
});
