import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import type { TranslationKey } from "@/constants/translations";

type FeatureCard = {
  icon: keyof typeof Feather.glyphMap;
  titleKey: TranslationKey;
  descKey: TranslationKey;
};

type FeatureGroup = {
  titleKey: TranslationKey;
  descKey: TranslationKey;
  accent: string;
  cards: FeatureCard[];
};

const GROUPS: FeatureGroup[] = [
  {
    titleKey: "vis_cp_title",
    descKey:  "vis_cp_desc",
    accent:   "#FFD21F",
    cards: [
      { icon: "heart",    titleKey: "vis_cp1_t", descKey: "vis_cp1_d" },
      { icon: "music",    titleKey: "vis_cp2_t", descKey: "vis_cp2_d" },
      { icon: "star",     titleKey: "vis_cp3_t", descKey: "vis_cp3_d" },
      { icon: "sun",      titleKey: "vis_cp4_t", descKey: "vis_cp4_d" },
    ],
  },
  {
    titleKey: "vis_mv_title",
    descKey:  "vis_mv_desc",
    accent:   "#21D6C5",
    cards: [
      { icon: "calendar", titleKey: "vis_mv1_t", descKey: "vis_mv1_d" },
      { icon: "activity", titleKey: "vis_mv2_t", descKey: "vis_mv2_d" },
      { icon: "users",    titleKey: "vis_mv3_t", descKey: "vis_mv3_d" },
      { icon: "mic",      titleKey: "vis_mv4_t", descKey: "vis_mv4_d" },
      { icon: "book",     titleKey: "vis_mv5_t", descKey: "vis_mv5_d" },
    ],
  },
  {
    titleKey: "vis_ri_title",
    descKey:  "vis_ri_desc",
    accent:   "#FF4E1F",
    cards: [
      { icon: "shield",       titleKey: "vis_ri1_t", descKey: "vis_ri1_d" },
      { icon: "heart",        titleKey: "vis_ri2_t", descKey: "vis_ri2_d" },
      { icon: "alert-circle", titleKey: "vis_ri3_t", descKey: "vis_ri3_d" },
      { icon: "wifi-off",     titleKey: "vis_ri4_t", descKey: "vis_ri4_d" },
      { icon: "globe",        titleKey: "vis_ri5_t", descKey: "vis_ri5_d" },
    ],
  },
];

function FeatureItem({ card, accent }: { card: FeatureCard; accent: string }) {
  const { t } = useLanguage();
  const colors = useColors();
  return (
    <View style={styles.featureItem}>
      <View style={[styles.iconBox, { backgroundColor: `${accent}1A` }]}>
        <Feather name={card.icon} size={16} color={accent} />
      </View>
      <View style={styles.featureText}>
        <Text style={[styles.featureTitle, { color: colors.foreground }]}>
          {t(card.titleKey)}
        </Text>
        <Text style={[styles.featureDesc, { color: colors.mutedForeground }]}>
          {t(card.descKey)}
        </Text>
      </View>
    </View>
  );
}

function GroupCard({ group }: { group: FeatureGroup }) {
  const { t } = useLanguage();
  const colors = useColors();
  return (
    <View style={[styles.groupCard, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
      {/* Accent top bar */}
      <View style={[styles.accentBar, { backgroundColor: group.accent }]} />
      <View style={styles.groupBody}>
        <Text style={[styles.groupTitle, { color: group.accent }]}>
          {t(group.titleKey)}
        </Text>
        <Text style={[styles.groupDesc, { color: colors.mutedForeground }]}>
          {t(group.descKey)}
        </Text>
        <View style={styles.divider} />
        {group.cards.map((card) => (
          <FeatureItem key={card.titleKey} card={card} accent={group.accent} />
        ))}
      </View>
    </View>
  );
}

export function VisionSection() {
  const { t } = useLanguage();
  const colors = useColors();
  return (
    <View style={styles.container}>
      {/* Section header */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionEyebrow, { color: colors.orange }]}>
          {t("vis_label")}
        </Text>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          {t("vis_title")}
        </Text>
        <Text style={[styles.sectionSub, { color: colors.mutedForeground }]}>
          {t("vis_sub")}
        </Text>
      </View>

      {/* 3 feature groups */}
      {GROUPS.map((group) => (
        <GroupCard key={group.titleKey} group={group} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  sectionHeader: {
    gap: 6,
  },
  sectionEyebrow: {
    fontFamily: "Inter_700Bold",
    fontSize: 11,
    letterSpacing: 2,
  },
  sectionTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  sectionSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 21,
  },
  groupCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  accentBar: {
    height: 3,
    width: "100%",
  },
  groupBody: {
    padding: 18,
    gap: 10,
  },
  groupTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 15,
    letterSpacing: 0.2,
  },
  groupDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 19,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginVertical: 2,
  },
  featureItem: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
    paddingVertical: 6,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: 1,
  },
  featureText: {
    flex: 1,
    gap: 2,
  },
  featureTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13.5,
    lineHeight: 18,
  },
  featureDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 12.5,
    lineHeight: 18,
  },
});
