import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import type { Emotion } from "@/constants/mockData";
import type { TranslationKey } from "@/constants/translations";
import { EmotionAvatar } from "@/components/EmotionAvatar";

type EmotionChipProps = {
  emotion: Emotion;
  selected?: boolean;
  onPress?: () => void;
};

export function EmotionChip({ emotion, selected, onPress }: EmotionChipProps) {
  const colors = useColors();
  const { t } = useLanguage();
  const labelKey = `emotion_${emotion.id}` as TranslationKey;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: selected ? `${emotion.color}28` : colors.glass,
          borderColor: selected ? emotion.color : colors.glassBorder,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <EmotionAvatar emotionId={emotion.id} size={48} selected={selected} />
      <Text
        style={[styles.label, { color: selected ? colors.foreground : colors.mutedForeground }]}
        numberOfLines={1}
      >
        {t(labelKey)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "30%",
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
  },
  label: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    textAlign: "center",
    letterSpacing: 0.3,
  },
});
