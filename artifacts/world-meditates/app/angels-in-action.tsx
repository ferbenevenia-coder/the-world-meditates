import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassCard } from "@/components/GlassCard";
import { HelpRequestCard } from "@/components/HelpRequestCard";
import { PillButton } from "@/components/PillButton";
import { useColors } from "@/hooks/useColors";
import { helpRequests } from "@/constants/mockData";

export default function AngelsInActionScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const [showRequests, setShowRequests] = useState(true);

  const handleShare = () => {
    Alert.alert("Prototype", "In the full app, this shares the request with your community feed.");
  };

  const handleContactOrg = () => {
    Alert.alert("Prototype", "In the full app, this connects you with a local NGO or organization.");
  };

  const handleICanHelp = () => {
    Alert.alert("Thank you", "Only help if it is safe. This is a prototype — no real request was sent.");
  };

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
            <Feather name="arrow-left" size={18} color={colors.foreground} />
          </Pressable>
        </View>

        <View style={styles.header}>
          <View style={[styles.badge, { backgroundColor: colors.accent }]}>
            <Feather name="heart" size={22} color={colors.gold} />
          </View>
          <Text style={[styles.title, { color: colors.foreground }]}>Angels in Action</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            When you cannot help directly, you can help someone be seen.
          </Text>
        </View>

        <View style={styles.actionRow}>
          <View style={{ flex: 1 }}>
            <PillButton
              label="Report someone who needs help"
              icon="camera"
              onPress={() => router.push("/report-help")}
              testID="report-help-button"
            />
          </View>
        </View>
        <View style={styles.actionRow}>
          <View style={{ flex: 1 }}>
            <PillButton
              label={showRequests ? "Viewing nearby requests" : "View nearby help requests"}
              icon="map-pin"
              variant={showRequests ? "outline" : "solid"}
              onPress={() => setShowRequests(true)}
            />
          </View>
        </View>

        <GlassCard style={styles.safetyCard}>
          <Feather name="shield" size={16} color={colors.gold} />
          <Text style={[styles.safetyText, { color: colors.mutedForeground }]}>
            Only help if it is safe. If there is immediate danger, contact local emergency services.
          </Text>
        </GlassCard>

        {showRequests ? (
          <View>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Nearby Help Requests</Text>
            <View style={styles.requestList}>
              {helpRequests.map((request) => (
                <HelpRequestCard
                  key={request.id}
                  request={request}
                  onICanHelp={handleICanHelp}
                  onShare={handleShare}
                  onContactOrg={handleContactOrg}
                />
              ))}
            </View>
          </View>
        ) : null}

        <Text style={[styles.prototypeNote, { color: colors.mutedForeground }]}>
          This is a visual prototype of the Angels in Action network — a humanitarian layer built on service and compassion.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    gap: 20,
  },
  topRow: {
    flexDirection: "row",
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 6,
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 24,
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 13.5,
    textAlign: "center",
    lineHeight: 19,
    paddingHorizontal: 20,
  },
  actionRow: {
    flexDirection: "row",
  },
  safetyCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  safetyText: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 17,
  },
  sectionTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 17,
    marginBottom: 12,
  },
  requestList: {
    gap: 14,
    alignItems: "flex-start",
  },
  prototypeNote: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
    textAlign: "center",
    lineHeight: 16,
    paddingHorizontal: 10,
  },
});
