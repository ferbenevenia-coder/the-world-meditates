import React from "react";
import { StyleSheet, View } from "react-native";

import { EmotionAvatar } from "@/components/EmotionAvatar";
import { emotions } from "@/constants/mockData";

// 13 avatars arranged as 4 – 5 – 4 rows for a balanced cluster
const ROW_1 = emotions.slice(0, 4);   // anxious stressed sad angry
const ROW_2 = emotions.slice(4, 9);   // fearful exhausted lonely confused grateful
const ROW_3 = emotions.slice(9, 13);  // love hopeful peaceful joyful

const SIZE = 38; // each avatar's inner SVG size; aura wrapper adds ~18px on each side

export function EmotionCluster() {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {ROW_1.map((e) => (
          <EmotionAvatar key={e.id} emotionId={e.id} size={SIZE} />
        ))}
      </View>
      <View style={[styles.row, styles.rowWide]}>
        {ROW_2.map((e) => (
          <EmotionAvatar key={e.id} emotionId={e.id} size={SIZE} />
        ))}
      </View>
      <View style={styles.row}>
        {ROW_3.map((e) => (
          <EmotionAvatar key={e.id} emotionId={e.id} size={SIZE} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 2,
    paddingVertical: 6,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
  },
  rowWide: {
    gap: 2,
  },
});
