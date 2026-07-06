import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassCard } from "@/components/GlassCard";
import { HelpCategoryChip } from "@/components/HelpCategoryChip";
import { PillButton } from "@/components/PillButton";
import { useColors } from "@/hooks/useColors";
import { helpCategories } from "@/constants/mockData";

export default function ReportHelpScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [published, setPublished] = useState(false);

  const canPublish = Boolean(selectedCategory) && note.trim().length > 0;

  if (published) {
    return (
      <View style={[styles.screen, styles.center, { backgroundColor: colors.background }]}>
        <View style={[styles.successBadge, { backgroundColor: colors.accent }]}>
          <Feather name="check" size={28} color={colors.gold} />
        </View>
        <Text style={[styles.successTitle, { color: colors.foreground }]}>Thank you for caring</Text>
        <Text style={[styles.successSubtitle, { color: colors.mutedForeground }]}>
          Your report would now be visible to nearby Angels. This is a prototype — nothing was actually sent.
        </Text>
        <PillButton label="Done" onPress={() => router.back()} testID="report-done-button" />
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + (isWeb ? 67 : 20), paddingBottom: insets.bottom + (isWeb ? 60 : 40) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topRow}>
          <Pressable onPress={() => router.back()} style={[styles.backButton, { backgroundColor: colors.accent }]}>
            <Feather name="x" size={18} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Report someone who needs help</Text>
          <View style={styles.backButtonSpacer} />
        </View>

        <Pressable style={[styles.photoPlaceholder, { backgroundColor: colors.accent, borderColor: colors.glassBorder }]}>
          <Feather name="camera" size={26} color={colors.mutedForeground} />
          <Text style={[styles.photoLabel, { color: colors.mutedForeground }]}>Tap to add a photo</Text>
          <Text style={[styles.photoHint, { color: colors.mutedForeground }]}>Prototype placeholder — no upload</Text>
        </Pressable>

        <GlassCard style={styles.locationCard}>
          <View style={[styles.locationIcon, { backgroundColor: colors.accent }]}>
            <Feather name="map-pin" size={16} color={colors.gold} />
          </View>
          <View style={styles.locationText}>
            <Text style={[styles.locationTitle, { color: colors.foreground }]}>Detected location</Text>
            <Text style={[styles.locationSubtitle, { color: colors.mutedForeground }]}>
              Mock location · 5th Ave & Elm St
            </Text>
          </View>
          <Text style={[styles.locationAction, { color: colors.gold }]}>Change</Text>
        </GlassCard>

        <View>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>What kind of help is needed?</Text>
          <View style={styles.categoryGrid}>
            {helpCategories.map((category) => (
              <HelpCategoryChip
                key={category.id}
                category={category}
                selected={selectedCategory === category.id}
                onPress={() => setSelectedCategory(category.id)}
              />
            ))}
          </View>
        </View>

        <View>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Describe the situation</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Share what you observed, gently and respectfully..."
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={4}
            style={[
              styles.textArea,
              { backgroundColor: colors.glass, borderColor: colors.glassBorder, color: colors.foreground },
            ]}
          />
        </View>

        <GlassCard style={styles.safetyCard}>
          <Feather name="shield" size={16} color={colors.gold} />
          <Text style={[styles.safetyText, { color: colors.mutedForeground }]}>
            Only report if it is safe to do so. If there is immediate danger, contact local emergency services
            instead of using this app.
          </Text>
        </GlassCard>

        <PillButton
          label="Publish Report"
          icon="send"
          onPress={() => canPublish && setPublished(true)}
          testID="publish-report-button"
        />
        {!canPublish ? (
          <Text style={[styles.helperText, { color: colors.mutedForeground }]}>
            Select a category and add a short description to publish.
          </Text>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    paddingHorizontal: 40,
  },
  content: {
    paddingHorizontal: 20,
    gap: 20,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  backButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonSpacer: {
    width: 34,
  },
  headerTitle: {
    flex: 1,
    fontFamily: "Inter_600SemiBold",
    fontSize: 15.5,
    textAlign: "center",
  },
  photoPlaceholder: {
    height: 150,
    borderRadius: 18,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  photoLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 13.5,
    marginTop: 4,
  },
  photoHint: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
  },
  locationCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  locationIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  locationText: {
    flex: 1,
    gap: 2,
  },
  locationTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13.5,
  },
  locationSubtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
  },
  locationAction: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12.5,
  },
  sectionLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14.5,
    marginBottom: 10,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  textArea: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    fontFamily: "Inter_400Regular",
    fontSize: 13.5,
    minHeight: 100,
    textAlignVertical: "top",
  },
  safetyCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  safetyText: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
    lineHeight: 16,
  },
  helperText: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
    textAlign: "center",
  },
  successBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: "center",
    justifyContent: "center",
  },
  successTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
  },
  successSubtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 19,
  },
});
