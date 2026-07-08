import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

type Event = {
  nameEN: string; nameES: string;
  city: string;
  dateEN: string; dateES: string;
  descEN: string; descES: string;
  tag: string;
  tagColor: string;
};

const EVENTS: Event[] = [
  {
    nameEN: "Deva Premal in Miami",          nameES: "Deva Premal en Miami",
    city: "Miami, FL",
    dateEN: "October 8, 2026",              dateES: "8 de octubre, 2026",
    descEN: "An evening of sacred chant, mantra, and collective silence with one of the world's most beloved spiritual artists.",
    descES: "Una noche de canto sagrado, mantra y silencio colectivo con una de las artistas espirituales más amadas del mundo.",
    tag: "Concert", tagColor: "#10B981",
  },
  {
    nameEN: "Full Moon Meditation",          nameES: "Meditación de luna llena",
    city: "Global · Online",
    dateEN: "November 15, 2026",            dateES: "15 de noviembre, 2026",
    descEN: "A global synchronized meditation at moonrise. Join thousands around the world breathing as one.",
    descES: "Una meditación global sincronizada al salir la luna. Unite a miles alrededor del mundo respirando como uno.",
    tag: "Global", tagColor: "#F59E0B",
  },
  {
    nameEN: "Kirtan & Breathwork Night",     nameES: "Kirtan & Breathwork Night",
    city: "Buenos Aires",
    dateEN: "September 27, 2026",           dateES: "27 de septiembre, 2026",
    descEN: "Live kirtan music combined with guided breathwork for a deeply transformative community evening.",
    descES: "Música kirtan en vivo combinada con breathwork guiado para una noche comunitaria de transformación profunda.",
    tag: "Workshop", tagColor: "#7C3AED",
  },
  {
    nameEN: "Yoga Sunset Community",         nameES: "Yoga Sunset Community",
    city: "Barcelona",
    dateEN: "October 22, 2026",             dateES: "22 de octubre, 2026",
    descEN: "Outdoor community yoga practice at sunset. All levels welcome.",
    descES: "Práctica de yoga comunitaria al aire libre al atardecer. Todos los niveles son bienvenidos.",
    tag: "Community", tagColor: "#21D6C5",
  },
  {
    nameEN: "Global Peace Meditation",       nameES: "Meditación por la paz global",
    city: "Global · Online",
    dateEN: "December 21, 2026",            dateES: "21 de diciembre, 2026",
    descEN: "Winter solstice global meditation for peace, intention setting, and collective healing.",
    descES: "Meditación global por la paz en el solsticio de invierno, con intenciones y sanación colectiva.",
    tag: "Global", tagColor: "#F59E0B",
  },
];

export default function UpcomingEventsScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { lang } = useLanguage();
  const es = lang === "es-ar";
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const toggleSave = (name: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <LinearGradient colors={["#065F46", "#1E3A5F"]} style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={12}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerIconWrap}>
          <Feather name="calendar" size={48} color="rgba(255,255,255,0.9)" />
        </View>
        <Text style={styles.headerEyebrow}>
          {es ? "COMUNIDAD GLOBAL" : "GLOBAL COMMUNITY"}
        </Text>
        <Text style={styles.headerTitle}>
          {es ? "Próximos eventos" : "Upcoming Events"}
        </Text>
        <Text style={styles.headerSub}>
          {es
            ? "Encontrá tu tribu, meditaciones, conciertos y encuentros wellness cerca tuyo."
            : "Find your tribe, meditations, concerts, and wellness gatherings near you."}
        </Text>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          {es ? "EVENTOS DESTACADOS" : "FEATURED EVENTS"}
        </Text>

        {EVENTS.map((ev) => {
          const isSaved = saved.has(ev.nameEN);
          return (
            <View key={ev.nameEN} style={[styles.eventCard, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
              {/* Top row */}
              <View style={styles.eventTop}>
                <View style={[styles.tagBadge, { backgroundColor: `${ev.tagColor}22` }]}>
                  <Text style={[styles.tagText, { color: ev.tagColor }]}>{ev.tag}</Text>
                </View>
                <Pressable onPress={() => toggleSave(ev.nameEN)} hitSlop={8}>
                  <Feather name={isSaved ? "bookmark" : "bookmark"} size={18} color={isSaved ? ev.tagColor : colors.mutedForeground} />
                </Pressable>
              </View>

              {/* Event name */}
              <Text style={[styles.eventName, { color: colors.foreground }]}>
                {es ? ev.nameES : ev.nameEN}
              </Text>

              {/* Meta */}
              <View style={styles.eventMeta}>
                <View style={styles.metaRow}>
                  <Feather name="map-pin" size={12} color={colors.mutedForeground} />
                  <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{ev.city}</Text>
                </View>
                <View style={styles.metaRow}>
                  <Feather name="calendar" size={12} color={colors.mutedForeground} />
                  <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{es ? ev.dateES : ev.dateEN}</Text>
                </View>
              </View>

              <Text style={[styles.eventDesc, { color: colors.mutedForeground }]}>
                {es ? ev.descES : ev.descEN}
              </Text>

              {/* Actions */}
              <View style={styles.eventActions}>
                <Pressable style={[styles.ticketBtn, { backgroundColor: ev.tagColor }]}>
                  <Text style={styles.ticketBtnText}>
                    {es ? "Comprar ticket" : "Buy ticket"}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => toggleSave(ev.nameEN)}
                  style={[styles.saveBtn, { borderColor: colors.glassBorder }]}
                >
                  <Text style={[styles.saveBtnText, { color: isSaved ? ev.tagColor : colors.mutedForeground }]}>
                    {isSaved ? (es ? "Guardado" : "Saved") : (es ? "Guardar" : "Save")}
                  </Text>
                </Pressable>
              </View>
            </View>
          );
        })}

        <View style={[styles.notice, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
          <Feather name="info" size={14} color={colors.mutedForeground} style={{ marginTop: 1 }} />
          <Text style={[styles.noticeText, { color: colors.mutedForeground }]}>
            {es
              ? "Prototipo visual. Los tickets y pagos reales estarán disponibles en la versión final."
              : "Visual prototype. Real tickets and payments will be available in the final version."}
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
  headerIconWrap: { alignSelf: "flex-start", marginBottom: 16 },
  headerEyebrow:  { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2, color: "rgba(255,255,255,0.6)", marginBottom: 6 },
  headerTitle:    { fontFamily: "Inter_700Bold", fontSize: 28, lineHeight: 34, letterSpacing: -0.4, color: "#fff", marginBottom: 10 },
  headerSub:      { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 21, color: "rgba(255,255,255,0.75)" },
  content:        { paddingHorizontal: 20, paddingTop: 28, gap: 16 },
  sectionLabel:   { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2, marginTop: 4, marginBottom: -2 },
  eventCard:      { borderRadius: 20, borderWidth: 1, padding: 18, gap: 10 },
  eventTop:       { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  tagBadge:       { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  tagText:        { fontFamily: "Inter_600SemiBold", fontSize: 11 },
  eventName:      { fontFamily: "Inter_700Bold", fontSize: 18, lineHeight: 24, letterSpacing: -0.2 },
  eventMeta:      { flexDirection: "row", gap: 14 },
  metaRow:        { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText:       { fontFamily: "Inter_400Regular", fontSize: 12 },
  eventDesc:      { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 19 },
  eventActions:   { flexDirection: "row", gap: 10, marginTop: 2 },
  ticketBtn:      { flex: 1, paddingVertical: 10, borderRadius: 14, alignItems: "center" },
  ticketBtnText:  { fontFamily: "Inter_600SemiBold", fontSize: 13.5, color: "#fff" },
  saveBtn:        { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 14, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  saveBtnText:    { fontFamily: "Inter_600SemiBold", fontSize: 13.5 },
  notice:         { borderRadius: 16, borderWidth: 1, padding: 14, flexDirection: "row", gap: 10 },
  noticeText:     { fontFamily: "Inter_400Regular", fontSize: 12.5, lineHeight: 18, flex: 1 },
});
