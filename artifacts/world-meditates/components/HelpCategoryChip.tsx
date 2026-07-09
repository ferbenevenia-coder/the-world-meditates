import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import type { HelpCategory } from "@/constants/mockData";

type HelpCategoryChipProps = {
  category: HelpCategory;
  selected?: boolean;
  onPress?: () => void;
};

export function HelpCategoryChip({ category, selected, onPress }: HelpCategoryChipProps) {
  const colors = useColors();
  const { lang } = useLanguage();
  const label = lang === "es-ar" ? category.labelEs : category.label;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? colors.gold : colors.glass,
          borderColor: selected ? colors.gold : colors.glassBorder,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <Feather
        name={category.icon as keyof typeof Feather.glyphMap}
        size={14}
        color={selected ? colors.primaryForeground : colors.gold}
      />
      <Text style={[styles.label, { color: selected ? colors.primaryForeground : colors.foreground }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 999,
    borderWidth: 1,
  },
  label: {
    fontFamily: "Inter_500Medium",
    fontSize: 12.5,
  },
});
