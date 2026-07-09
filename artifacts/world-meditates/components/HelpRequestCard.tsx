import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { GlassCard } from "@/components/GlassCard";
import { PillButton } from "@/components/PillButton";
import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import { helpCategories, type HelpRequest } from "@/constants/mockData";

type HelpRequestCardProps = {
  request: HelpRequest;
  onICanHelp?: () => void;
  onShare?: () => void;
  onContactOrg?: () => void;
};

export function HelpRequestCard({ request, onICanHelp, onShare, onContactOrg }: HelpRequestCardProps) {
  const colors = useColors();
  const { lang } = useLanguage();
  const es = lang === "es-ar";
  const category = helpCategories.find((c) => c.id === request.categoryId);
  const categoryLabel = category ? (es ? category.labelEs : category.label) : (es ? "Ayuda" : "Help needed");

  return (
    <GlassCard style={styles.card}>
      <View style={[styles.photoPlaceholder, { backgroundColor: colors.accent, borderColor: colors.glassBorder }]}>
        <Feather name="image" size={22} color={colors.mutedForeground} />
        <Text style={[styles.photoLabel, { color: colors.mutedForeground }]}>
          {es ? "Foto del lugar o situación" : "Photo of the place or situation"}
        </Text>
      </View>

      <View style={styles.metaRow}>
        <View style={[styles.categoryPill, { backgroundColor: colors.gold }]}>
          <Feather name={(category?.icon ?? "alert-circle") as keyof typeof Feather.glyphMap} size={12} color={colors.primaryForeground} />
          <Text style={styles.categoryText}>{categoryLabel}</Text>
        </View>
        <Text style={[styles.time, { color: colors.mutedForeground }]}>{request.timePosted}</Text>
      </View>

      <Text style={[styles.description, { color: colors.foreground }]}>
        {es ? request.descriptionEs : request.description}
      </Text>

      <View style={styles.locationRow}>
        <Feather name="map-pin" size={12} color={colors.gold} />
        <Text style={[styles.location, { color: colors.mutedForeground }]}>
          {request.location} · {request.distance}
        </Text>
      </View>

      <View style={styles.actionsRow}>
        <View style={{ flex: 1 }}>
          <PillButton
            label={es ? "Puedo ayudar" : "I can help"}
            icon="heart"
            onPress={onICanHelp}
          />
        </View>
        <View style={{ flex: 1 }}>
          <PillButton
            label={es ? "Compartir" : "Share"}
            icon="share-2"
            variant="outline"
            onPress={onShare}
          />
        </View>
      </View>
      <PillButton
        label={es ? "Contactar organización" : "Contact organization"}
        icon="phone"
        variant="ghost"
        onPress={onContactOrg}
      />
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  photoPlaceholder: {
    height: 110,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  photoLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  categoryPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  categoryText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    color: "#141327",
  },
  time: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
  },
  description: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 19,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  location: {
    fontFamily: "Inter_500Medium",
    fontSize: 11.5,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 8,
  },
});
