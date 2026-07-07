import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";
import type { Lang } from "@/constants/translations";

const OPTIONS: { id: Lang; label: string }[] = [
  { id: "en",    label: "English" },
  { id: "es-ar", label: "Español Argentino" },
];

export function LanguageSelector() {
  const { lang, setLang } = useLanguage();
  const colors = useColors();

  return (
    <View style={[styles.container, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
      {OPTIONS.map((opt, i) => {
        const active = lang === opt.id;
        return (
          <TouchableOpacity
            key={opt.id}
            onPress={() => setLang(opt.id)}
            activeOpacity={0.75}
            style={[
              styles.option,
              active && { backgroundColor: colors.orange },
              i === 0 && styles.optionFirst,
              i === OPTIONS.length - 1 && styles.optionLast,
            ]}
          >
            <Text
              style={[
                styles.label,
                { color: active ? "#FFFFFF" : colors.mutedForeground },
                active && styles.labelActive,
              ]}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  option: {
    flex: 1,
    paddingVertical: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  optionFirst: {
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
  },
  optionLast: {
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  },
  label: {
    fontFamily: "Inter_500Medium",
    fontSize: 12.5,
  },
  labelActive: {
    fontFamily: "Inter_700Bold",
  },
});
