import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CinematicCard } from "@/components/CinematicCard";
import { EmotionCluster } from "@/components/EmotionCluster";
import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import { useCardOrder, DEFAULT_ORDER } from "@/hooks/useCardOrder";
import type { TranslationKey } from "@/constants/translations";

type HomeCardDef = {
  id: string;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  icon: keyof typeof Feather.glyphMap;
  gradient: [string, string];
  textDark: boolean;
  route: string;
};

const CARD_DEFS: HomeCardDef[] = [
  // Each card has its own distinct color identity — no duplicated tones
  { id: "angels",  titleKey: "card_angels_title",  subtitleKey: "card_angels_sub",  icon: "heart",      gradient: ["#FF0080", "#C2006A"], textDark: false, route: "/angels-in-action" },   // hot pink → magenta
  { id: "sos",     titleKey: "card_sos_title",     subtitleKey: "card_sos_sub",     icon: "feather",    gradient: ["#FF3D00", "#7F1D1D"], textDark: false, route: "/sos-calm" },            // red-orange → deep red
  { id: "world",   titleKey: "card_world_title",   subtitleKey: "card_world_sub",   icon: "globe",      gradient: ["#FFD21F", "#F59E0B"], textDark: true,  route: "/(tabs)/world" },        // bright yellow → golden sun
  { id: "connect", titleKey: "card_connect_title", subtitleKey: "card_connect_sub", icon: "users",      gradient: ["#22D3EE", "#0369A1"], textDark: false, route: "/(tabs)/community" },    // bright cyan → deep ocean
  { id: "freq",    titleKey: "card_freq_title",    subtitleKey: "card_freq_sub",    icon: "headphones", gradient: ["#3B82F6", "#1E1B4B"], textDark: false, route: "/healing-frequencies" }, // electric blue → deep indigo
  { id: "wmatch",  titleKey: "card_wmatch_title",  subtitleKey: "card_wmatch_sub",  icon: "zap",        gradient: ["#A855F7", "#6D28D9"], textDark: false, route: "/wellness-match" },       // violet → electric lavender
  { id: "offline", titleKey: "card_offline_title", subtitleKey: "card_offline_sub", icon: "shield",     gradient: ["#F97316", "#7C2D12"], textDark: false, route: "/offline-calm-kit" },    // burnt orange → deep copper
  { id: "trauma",  titleKey: "card_trauma_title",  subtitleKey: "card_trauma_sub",  icon: "sun",        gradient: ["#38BDF8", "#818CF8"], textDark: false, route: "/post-trauma-support" }, // sky blue → lavender
  { id: "events",  titleKey: "card_events_title",  subtitleKey: "card_events_sub",  icon: "calendar",   gradient: ["#22C55E", "#15803D"], textDark: false, route: "/upcoming-events" },     // emerald → deep green
  { id: "sacred",  titleKey: "card_sacred_title",  subtitleKey: "card_sacred_sub",  icon: "book-open",  gradient: ["#6D28D9", "#D97706"], textDark: false, route: "/sacred-knowledge" },   // deep purple → sacred gold
  { id: "challenge", titleKey: "card_challenge_title", subtitleKey: "card_challenge_sub", icon: "award", gradient: ["#84CC16", "#F97316"], textDark: true,  route: "/challenge-3-days" }, // lime → yellow → warm orange
  { id: "blessings", titleKey: "card_blessings_title", subtitleKey: "card_blessings_sub", icon: "sunrise", gradient: ["#7C3AED", "#F59E0B"], textDark: false, route: "/blessings" },       // deep purple → pink → golden light
];

const BY_ID: Record<string, HomeCardDef> = Object.fromEntries(CARD_DEFS.map((c) => [c.id, c]));

function moveItem(arr: string[], from: number, to: number): string[] {
  if (to < 0 || to >= arr.length) return arr;
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export default function HomeScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const { order, saveOrder, resetOrder } = useCardOrder();

  const [editMode, setEditMode] = useState(false);
  const [draft, setDraft] = useState<string[]>([]);

  const enterEdit = () => { setDraft([...order]); setEditMode(true); };
  const cancelEdit = () => setEditMode(false);
  const confirmEdit = () => { saveOrder(draft); setEditMode(false); };
  const restoreDefault = () => { resetOrder(); setDraft([...DEFAULT_ORDER]); };
  const move = (i: number, dir: -1 | 1) => setDraft((prev) => moveItem(prev, i, i + dir));

  const orderedCards = order.map((id) => BY_ID[id]).filter(Boolean);
  const draftCards   = draft.map((id) => BY_ID[id]).filter(Boolean);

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
          <Text style={[styles.greeting, { color: colors.foreground }]}>{t("home_headline")}</Text>
        </View>

        {/* Emotion avatar cluster */}
        <EmotionCluster />

        {/* ── Edit mode ─────────────────────────────────── */}
        {editMode ? (
          <View style={styles.editSection}>
            <View style={styles.editHeader}>
              <Text style={[styles.editTitle, { color: colors.foreground }]}>{t("edit_home_btn")}</Text>
              <Text style={[styles.editHint, { color: colors.mutedForeground }]}>{t("edit_home_hint")}</Text>
            </View>

            {/* Reorderable list */}
            <View style={[styles.editList, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
              {draftCards.map((card, i) => (
                <View
                  key={card.id}
                  style={[
                    styles.editItem,
                    i < draftCards.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.glassBorder },
                  ]}
                >
                  <View style={[styles.colorStripe, { backgroundColor: card.gradient[0] }]} />
                  <Feather name="menu" size={15} color={colors.mutedForeground} style={{ marginHorizontal: 12 }} />
                  <Text style={[styles.editItemTitle, { color: colors.foreground }]} numberOfLines={1}>
                    {t(card.titleKey)}
                  </Text>
                  <Pressable
                    onPress={() => move(i, -1)}
                    disabled={i === 0}
                    style={[styles.arrowBtn, { opacity: i === 0 ? 0.2 : 1 }]}
                    hitSlop={8}
                  >
                    <Feather name="chevron-up" size={20} color={colors.foreground} />
                  </Pressable>
                  <Pressable
                    onPress={() => move(i, 1)}
                    disabled={i === draftCards.length - 1}
                    style={[styles.arrowBtn, { opacity: i === draftCards.length - 1 ? 0.2 : 1, marginRight: 6 }]}
                    hitSlop={8}
                  >
                    <Feather name="chevron-down" size={20} color={colors.foreground} />
                  </Pressable>
                </View>
              ))}
            </View>

            {/* Save */}
            <Pressable onPress={confirmEdit} style={[styles.saveBtn, { backgroundColor: colors.orange }]}>
              <Text style={styles.saveBtnText}>{t("edit_home_save")}</Text>
            </Pressable>

            {/* Cancel + Reset */}
            <View style={styles.secondaryRow}>
              <Pressable onPress={cancelEdit} style={[styles.secondaryBtn, { borderColor: colors.glassBorder }]}>
                <Text style={[styles.secondaryBtnText, { color: colors.foreground }]}>{t("edit_home_cancel")}</Text>
              </Pressable>
              <Pressable onPress={restoreDefault} style={[styles.secondaryBtn, { borderColor: colors.glassBorder }]}>
                <Text style={[styles.secondaryBtnText, { color: colors.mutedForeground }]}>{t("edit_home_reset")}</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          /* ── Normal view ─────────────────────────────── */
          <>
            {/* Edit Home button */}
            <View style={styles.editRow}>
              <Pressable
                onPress={enterEdit}
                style={[styles.editBtn, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}
              >
                <Feather name="sliders" size={12} color={colors.mutedForeground} />
                <Text style={[styles.editBtnText, { color: colors.mutedForeground }]}>{t("edit_home_btn")}</Text>
              </Pressable>
            </View>

            {/* All cards in saved order */}
            <View style={styles.cardsStack}>
              {orderedCards.map((card) => (
                <CinematicCard
                  key={card.id}
                  title={t(card.titleKey)}
                  subtitle={t(card.subtitleKey)}
                  icon={card.icon}
                  gradient={card.gradient}
                  textDark={card.textDark}
                  onPress={() => router.push(card.route as any)}
                />
              ))}
            </View>

          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen:           { flex: 1 },
  content:          { paddingHorizontal: 20, gap: 30 },
  header:           { gap: 8, alignItems: "center" },
  eyebrow:          { fontFamily: "Inter_700Bold", fontSize: 12, letterSpacing: 2, textAlign: "center" },
  greeting:         { fontFamily: "Inter_700Bold", fontSize: 30, lineHeight: 36, letterSpacing: -0.5, textAlign: "center" },
  editRow:          { alignItems: "flex-end", marginBottom: -16 },
  editBtn:          { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  editBtnText:      { fontFamily: "Inter_500Medium", fontSize: 12 },
  cardsStack:       { gap: 14 },
  editSection:      { gap: 14 },
  editHeader:       { gap: 4 },
  editTitle:        { fontFamily: "Inter_700Bold", fontSize: 20, letterSpacing: -0.2 },
  editHint:         { fontFamily: "Inter_400Regular", fontSize: 13, lineHeight: 19 },
  editList:         { borderRadius: 20, borderWidth: 1, overflow: "hidden" },
  editItem:         { flexDirection: "row", alignItems: "center", minHeight: 56 },
  colorStripe:      { width: 4, alignSelf: "stretch" },
  editItemTitle:    { flex: 1, fontFamily: "Inter_600SemiBold", fontSize: 14 },
  arrowBtn:         { width: 34, height: 34, alignItems: "center", justifyContent: "center" },
  saveBtn:          { paddingVertical: 15, borderRadius: 16, alignItems: "center" },
  saveBtnText:      { fontFamily: "Inter_700Bold", fontSize: 15, color: "#fff" },
  secondaryRow:     { flexDirection: "row", gap: 10 },
  secondaryBtn:     { flex: 1, paddingVertical: 13, borderRadius: 16, alignItems: "center", borderWidth: 1 },
  secondaryBtnText: { fontFamily: "Inter_600SemiBold", fontSize: 14 },
});
