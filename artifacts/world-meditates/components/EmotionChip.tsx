import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Emotion } from "@/constants/mockData";

type EmotionChipProps = {
  emotion: Emotion;
  selected?: boolean;
  onPress?: () => void;
};

export function EmotionChip({ emotion, selected, onPress }: EmotionChipProps) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? emotion.color : colors.glass,
          borderColor: selected ? emotion.color : colors.glassBorder,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: selected ? "rgba(10,12,36,0.22)" : "rgba(232,183,93,0.14)" },
        ]}
      >
        <Feather
          name={emotion.icon as keyof typeof Feather.glyphMap}
          size={15}
          color={selected ? "#141327" : colors.gold}
        />
      </View>
      <Text style={[styles.label, { color: selected ? "#141327" : colors.foreground }]}>
        {emotion.label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: "Inter_500Medium",
    fontSize: 13.5,
  },
});
