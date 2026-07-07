import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { EmotionAvatar } from "@/components/EmotionAvatar";
import { useLanguage } from "@/context/LanguageContext";
import { emotions } from "@/constants/mockData";
import type { TranslationKey } from "@/constants/translations";

// 13 avatars arranged as 4 – 5 – 4 rows
const ROW_1 = emotions.slice(0, 4);   // anxious stressed sad angry
const ROW_2 = emotions.slice(4, 9);   // fearful exhausted lonely confused grateful
const ROW_3 = emotions.slice(9, 13);  // love hopeful peaceful joyful

const SIZE = 34; // smaller to leave room for labels

function AvatarItem({ emotionId }: { emotionId: string }) {
  const { t } = useLanguage();
  const labelKey = `emotion_${emotionId}` as TranslationKey;

  return (
    <View style={styles.item}>
      <EmotionAvatar emotionId={emotionId} size={SIZE} />
      <Text style={styles.label} numberOfLines={1}>
        {t(labelKey)}
      </Text>
    </View>
  );
}

export function EmotionCluster() {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {ROW_1.map((e) => <AvatarItem key={e.id} emotionId={e.id} />)}
      </View>
      <View style={[styles.row, styles.rowWide]}>
        {ROW_2.map((e) => <AvatarItem key={e.id} emotionId={e.id} />)}
      </View>
      <View style={styles.row}>
        {ROW_3.map((e) => <AvatarItem key={e.id} emotionId={e.id} />)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  rowWide: {
    gap: 4,
  },
  item: {
    alignItems: "center",
    gap: 3,
    width: 60,
  },
  label: {
    fontFamily: "Inter_500Medium",
    fontSize: 9.5,
    textAlign: "center",
    color: "rgba(247,241,227,0.75)",
    letterSpacing: 0.1,
  },
});
