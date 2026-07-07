import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BreathingOrb } from "@/components/BreathingOrb";
import { useLanguage } from "@/context/LanguageContext";

export function CoverScreen() {
  const { enterApp, t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const handleEnter = (lang: "en" | "es-ar") => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false,
    }).start(() => enterApp(lang));
  };

  return (
    <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={["#020008", "#060012", "#0C0120", "#14042E", "#1C0640"]}
        locations={[0, 0.2, 0.45, 0.7, 1]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={styles.gradient}
      >
        {/* Ambient glow rings */}
        <View style={styles.glowRing1} />
        <View style={styles.glowRing2} />
        <View style={styles.glowRing3} />

        {/* Top section — brand */}
        <View style={[styles.topSection, { paddingTop: insets.top + (isWeb ? 60 : 52) }]}>
          <Text style={styles.brandEyebrow}>✦  THE WORLD MEDITATES  ✦</Text>
        </View>

        {/* Central orb — the glowing Earth */}
        <View style={styles.orbSection}>
          <View style={styles.orbGlowWrap}>
            <View style={styles.orbOuterGlow} />
            <View style={styles.orbInnerGlow} />
            <BreathingOrb size={220} running />
          </View>
          <Text style={styles.tagline}>{t("cover_tagline")}</Text>
        </View>

        {/* Meditator silhouettes hint */}
        <View style={styles.sittingRow}>
          {["◉", "●", "◉"].map((glyph, i) => (
            <Text key={i} style={[styles.sittingGlyph, i === 1 && styles.sittingGlyphCenter]}>
              {glyph}
            </Text>
          ))}
        </View>

        {/* Bottom section */}
        <View style={[styles.bottomSection, { paddingBottom: insets.bottom + (isWeb ? 40 : 36) }]}>
          {/* Inspiration credit */}
          <Text style={styles.inspiration}>{t("cover_inspiration")}</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Language buttons */}
          <View style={styles.buttonsRow}>
            <Pressable
              style={({ pressed }) => [styles.langButton, pressed && styles.langButtonPressed]}
              onPress={() => handleEnter("en")}
            >
              <Text style={styles.langButtonText}>{t("cover_enter_en")}</Text>
            </Pressable>

            <View style={styles.buttonSeparator} />

            <Pressable
              style={({ pressed }) => [styles.langButton, pressed && styles.langButtonPressed]}
              onPress={() => handleEnter("es-ar")}
            >
              <Text style={styles.langButtonText}>{t("cover_enter_es")}</Text>
            </Pressable>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
  },
  gradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },

  // Ambient glow rings
  glowRing1: {
    position: "absolute",
    width: 460,
    height: 460,
    borderRadius: 230,
    backgroundColor: "rgba(90,60,200,0.08)",
    top: "28%",
    alignSelf: "center",
  },
  glowRing2: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(255,78,31,0.07)",
    top: "32%",
    alignSelf: "center",
  },
  glowRing3: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,210,31,0.06)",
    top: "37%",
    alignSelf: "center",
  },

  // Top
  topSection: {
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 6,
  },
  brandEyebrow: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11.5,
    letterSpacing: 2.4,
    color: "rgba(255,210,31,0.85)",
    textAlign: "center",
  },

  // Orb
  orbSection: {
    alignItems: "center",
    gap: 18,
  },
  orbGlowWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  orbOuterGlow: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(90,60,200,0.14)",
  },
  orbInnerGlow: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "rgba(255,78,31,0.10)",
  },
  tagline: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    letterSpacing: -0.3,
    color: "#F7F1E3",
    textAlign: "center",
    textShadowColor: "rgba(255,210,31,0.35)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },

  // Meditators
  sittingRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 20,
    marginTop: -8,
  },
  sittingGlyph: {
    fontSize: 20,
    color: "rgba(255,210,31,0.30)",
  },
  sittingGlyphCenter: {
    fontSize: 28,
    color: "rgba(255,210,31,0.50)",
  },

  // Bottom
  bottomSection: {
    width: "100%",
    paddingHorizontal: 28,
    alignItems: "center",
    gap: 18,
  },
  inspiration: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    color: "rgba(247,241,227,0.52)",
    fontStyle: "italic",
    paddingHorizontal: 8,
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: "rgba(255,210,31,0.25)",
  },

  // Language buttons
  buttonsRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  buttonSeparator: {
    width: 12,
  },
  langButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,210,31,0.35)",
  },
  langButtonPressed: {
    backgroundColor: "rgba(255,210,31,0.18)",
    borderColor: "rgba(255,210,31,0.70)",
  },
  langButtonText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15.5,
    color: "#F7F1E3",
    letterSpacing: 0.4,
  },
});
