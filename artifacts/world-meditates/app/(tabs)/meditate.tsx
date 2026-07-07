import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmotionChip } from "@/components/EmotionChip";
import { GlassCard } from "@/components/GlassCard";
import { MeditationCard } from "@/components/MeditationCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";
import { emotions, meditations } from "@/constants/mockData";

export default function MeditateScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [selectedEmotion, setSelectedEmotion] = useState(emotions[0].id);

  const filtered = useMemo(
    () => meditations.filter((m) => m.emotionId === selectedEmotion),
    [selectedEmotion],
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + (isWeb ? 67 : 20), paddingBottom: insets.bottom + (isWeb ? 118 : 110) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.foreground }]}>{t("med_title")}</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>{t("med_sub")}</Text>
        </View>

        <View style={styles.emotionGrid}>
          {emotions.map((emotion) => (
            <EmotionChip
              key={emotion.id}
              emotion={emotion}
              selected={selectedEmotion === emotion.id}
              onPress={() => setSelectedEmotion(emotion.id)}
            />
          ))}
        </View>

        <View>
          <SectionHeader title={t("med_for_feeling")} />
          <View style={styles.list}>
            {filtered.map((meditation) => (
              <MeditationCard key={meditation.id} meditation={meditation} />
            ))}
          </View>
        </View>

        <Pressable onPress={() => router.push("/sos-calm")}>
          <GlassCard style={styles.sosBanner}>
            <View style={[styles.sosIconWrap, { backgroundColor: "rgba(255,107,74,0.16)" }]}>
              <Feather name="feather" size={18} color={colors.coral} />
            </View>
            <View style={styles.sosTextBlock}>
              <Text style={[styles.sosTitle, { color: colors.foreground }]}>{t("med_sos_title")}</Text>
              <Text style={[styles.sosSubtitle, { color: colors.mutedForeground }]}>{t("med_sos_sub")}</Text>
            </View>
            <Feather name="arrow-right" size={18} color={colors.coral} />
          </GlassCard>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 24 },
  header: { gap: 6 },
  title: { fontFamily: "Inter_700Bold", fontSize: 26 },
  subtitle: { fontFamily: "Inter_400Regular", fontSize: 13.5, lineHeight: 19 },
  emotionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  list: { gap: 12 },
  sosBanner: { flexDirection: "row", alignItems: "center", gap: 14 },
  sosIconWrap: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  sosTextBlock: { flex: 1, gap: 2 },
  sosTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14.5 },
  sosSubtitle: { fontFamily: "Inter_400Regular", fontSize: 12 },
});
