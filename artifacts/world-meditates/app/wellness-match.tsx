import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

type ConnectionType = { id: string; labelEN: string; labelES: string; icon: string };
const CONNECTION_TYPES: ConnectionType[] = [
  { id: "meditation", labelEN: "Meditation partner",     labelES: "Compañero/a de meditación", icon: "moon" },
  { id: "yoga",       labelEN: "Yoga friend",            labelES: "Amigo/a de yoga",           icon: "feather" },
  { id: "dating",     labelEN: "Conscious dating",       labelES: "Conscious dating",          icon: "heart" },
  { id: "events",     labelEN: "Events companion",       labelES: "Compañero/a de eventos",    icon: "map-pin" },
  { id: "spiritual",  labelEN: "Spiritual conversation", labelES: "Conversación espiritual",   icon: "message-circle" },
];

type Profile = { name: string; location: string; practiceEN: string; practiceES: string; tagEN: string; tagES: string; years: number; emoji: string };
const PROFILES: Profile[] = [
  { name: "Valentina M.", location: "Buenos Aires", practiceEN: "Vipassana · Vinyasa",    practiceES: "Vipassana · Vinyasa",    tagEN: "Meditation partner",     tagES: "Compañera de meditación", years: 4, emoji: "🌸" },
  { name: "Santiago R.",  location: "Miami",         practiceEN: "Kundalini · Breathwork", practiceES: "Kundalini · Breathwork", tagEN: "Spiritual conversation", tagES: "Conversación espiritual", years: 6, emoji: "🌿" },
  { name: "Clara B.",     location: "Barcelona",     practiceEN: "Yin Yoga · Meditation",  practiceES: "Yin Yoga · Meditación",  tagEN: "Yoga friend",            tagES: "Amiga de yoga",           years: 3, emoji: "☀️" },
  { name: "Tomás A.",     location: "Mendoza",       practiceEN: "Zen · Sound healing",    practiceES: "Zen · Sanación sonora",  tagEN: "Events companion",       tagES: "Compañero de eventos",    years: 7, emoji: "🎶" },
];

export default function WellnessMatchScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { lang } = useLanguage();
  const es = lang === "es-ar";
  const [activeType, setActiveType] = useState("meditation");

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <LinearGradient colors={["#BE185D", "#7C3AED"]} style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={12}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerIconWrap}>
          <Feather name="zap" size={48} color="rgba(255,255,255,0.9)" />
        </View>
        <Text style={styles.headerEyebrow}>WELLNESS MATCH</Text>
        <Text style={styles.headerTitle}>
          {es ? "Encontrá tu tribu" : "Find your tribe"}
        </Text>
        <Text style={styles.headerSub}>
          {es
            ? "Conectá con yoguis, meditadores y personas que vibran en un camino similar al tuyo."
            : "Connect with yogis, meditators, and people vibrating on a similar path to yours."}
        </Text>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Connection type selector */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          {es ? "TIPO DE CONEXIÓN" : "CONNECTION TYPE"}
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips} contentContainerStyle={{ gap: 8 }}>
          {CONNECTION_TYPES.map((ct) => {
            const active = activeType === ct.id;
            return (
              <Pressable
                key={ct.id}
                onPress={() => setActiveType(ct.id)}
                style={[styles.chip, { backgroundColor: active ? "#BE185D" : colors.glass, borderColor: active ? "#BE185D" : colors.glassBorder }]}
              >
                <Feather name={ct.icon as any} size={13} color={active ? "#fff" : colors.mutedForeground} />
                <Text style={[styles.chipLabel, { color: active ? "#fff" : colors.mutedForeground }]}>
                  {es ? ct.labelES : ct.labelEN}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Profiles */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          {es ? "PERFILES CERCA TUYO" : "PROFILES NEAR YOU"}
        </Text>

        {PROFILES.map((p) => (
          <View key={p.name} style={[styles.profileCard, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
            <View style={styles.profileAvatarWrap}>
              <Text style={styles.profileEmoji}>{p.emoji}</Text>
            </View>
            <View style={styles.profileInfo}>
              <View style={styles.profileHeader}>
                <Text style={[styles.profileName, { color: colors.foreground }]}>{p.name}</Text>
                <View style={[styles.tagBadge, { backgroundColor: "rgba(190,24,93,0.15)" }]}>
                  <Text style={[styles.tagText, { color: "#EC4899" }]}>{es ? p.tagES : p.tagEN}</Text>
                </View>
              </View>
              <Text style={[styles.profileLocation, { color: colors.mutedForeground }]}>
                <Feather name="map-pin" size={11} /> {p.location}
              </Text>
              <Text style={[styles.profilePractice, { color: colors.mutedForeground }]}>
                {es ? p.practiceES : p.practiceEN} · {p.years}{es ? " años" : " years"}
              </Text>
            </View>
            <Pressable style={[styles.connectBtn, { borderColor: "#EC4899" }]}>
              <Feather name="zap" size={14} color="#EC4899" />
            </Pressable>
          </View>
        ))}

        <View style={[styles.notice, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
          <Feather name="info" size={14} color={colors.mutedForeground} style={{ marginTop: 1 }} />
          <Text style={[styles.noticeText, { color: colors.mutedForeground }]}>
            {es
              ? "Prototipo visual. La conexión real y el sistema de matching estarán en la versión final."
              : "Visual prototype. Real connection and matching system will be in the final version."}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen:            { flex: 1 },
  header:            { paddingHorizontal: 24, paddingBottom: 32 },
  backBtn:           { alignSelf: "flex-start", marginBottom: 20 },
  headerIconWrap:    { alignSelf: "flex-start", marginBottom: 16 },
  headerEyebrow:     { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2, color: "rgba(255,255,255,0.6)", marginBottom: 6 },
  headerTitle:       { fontFamily: "Inter_700Bold", fontSize: 28, lineHeight: 34, letterSpacing: -0.4, color: "#fff", marginBottom: 10 },
  headerSub:         { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 21, color: "rgba(255,255,255,0.75)" },
  content:           { paddingHorizontal: 20, paddingTop: 28, gap: 14 },
  sectionLabel:      { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2, marginTop: 4, marginBottom: -2 },
  chips:             { marginBottom: 2 },
  chip:              { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  chipLabel:         { fontFamily: "Inter_500Medium", fontSize: 12.5 },
  profileCard:       { borderRadius: 18, borderWidth: 1, padding: 16, flexDirection: "row", alignItems: "center", gap: 14 },
  profileAvatarWrap: { width: 50, height: 50, borderRadius: 25, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
  profileEmoji:      { fontSize: 26 },
  profileInfo:       { flex: 1, gap: 4 },
  profileHeader:     { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  profileName:       { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  tagBadge:          { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  tagText:           { fontFamily: "Inter_500Medium", fontSize: 11 },
  profileLocation:   { fontFamily: "Inter_400Regular", fontSize: 12.5 },
  profilePractice:   { fontFamily: "Inter_400Regular", fontSize: 12.5 },
  connectBtn:        { width: 38, height: 38, borderRadius: 19, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  notice:            { borderRadius: 16, borderWidth: 1, padding: 14, flexDirection: "row", gap: 10, marginTop: 4 },
  noticeText:        { fontFamily: "Inter_400Regular", fontSize: 12.5, lineHeight: 18, flex: 1 },
});
