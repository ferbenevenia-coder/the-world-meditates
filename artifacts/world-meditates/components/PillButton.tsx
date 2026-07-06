import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, Pressable, StyleSheet, Text } from "react-native";

import { useColors } from "@/hooks/useColors";

type PillButtonProps = {
  label: string;
  icon?: keyof typeof Feather.glyphMap;
  variant?: "solid" | "outline" | "ghost";
  onPress?: () => void;
  testID?: string;
};

/** Standard rounded button used across screens for consistent, warm CTAs. */
export function PillButton({ label, icon, variant = "solid", onPress, testID }: PillButtonProps) {
  const colors = useColors();

  const handlePress = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress?.();
  };

  const isSolid = variant === "solid";
  const isOutline = variant === "outline";

  return (
    <Pressable
      onPress={handlePress}
      testID={testID}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: isSolid ? colors.primary : isOutline ? "transparent" : colors.glass,
          borderWidth: isOutline ? 1.2 : 0,
          borderColor: colors.gold,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      {icon ? (
        <Feather
          name={icon}
          size={16}
          color={isSolid ? colors.primaryForeground : colors.gold}
          style={styles.icon}
        />
      ) : null}
      <Text
        style={[
          styles.label,
          { color: isSolid ? colors.primaryForeground : colors.gold },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 999,
    gap: 8,
  },
  icon: {
    marginTop: -1,
  },
  label: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14.5,
  },
});
