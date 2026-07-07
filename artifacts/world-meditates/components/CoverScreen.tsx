import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import {
  Animated,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useLanguage } from "@/context/LanguageContext";

const COVER_IMAGE = require("../assets/images/cover.png");

// Image native size: 853 × 1844  (aspect 0.4626)
const IMG_W = 853;
const IMG_H = 1844;

export function CoverScreen() {
  const { enterApp, t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const { width: screenW, height: screenH } = useWindowDimensions();

  // Scale to fill full width, maintain aspect ratio
  const displayW = screenW;
  const displayH = Math.round(displayW * (IMG_H / IMG_W)); // ~925 on 428px wide screen

  // Default cover centres vertically: imageTop = (screenH - displayH) / 2 (negative)
  // Shift image UP by 60px extra so the composition feels balanced.
  const SHIFT_UP = 60;
  const imageTop = Math.round((screenH - displayH) / 2) - SHIFT_UP;

  const handleEnter = (lang: "en" | "es-ar") => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 480,
      useNativeDriver: false,
    }).start(() => enterApp(lang));
  };

  return (
    <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
      {/* Deep space background */}
      <View style={styles.background} />

      {/* Image — explicit pixel dimensions + vertical offset for precise centering */}
      <View style={styles.clip}>
        <Image
          source={COVER_IMAGE}
          style={{ position: "absolute", top: imageTop, left: 0, width: displayW, height: displayH }}
          resizeMode="stretch"
        />
      </View>

      {/* Gradient scrim — only covers the very bottom so artwork stays clean */}
      <LinearGradient
        colors={["transparent", "rgba(2,0,14,0.60)", "rgba(2,0,14,0.97)"]}
        locations={[0.20, 0.58, 0.88]}
        style={styles.scrim}
        pointerEvents="none"
      />

      {/* Bottom panel */}
      <View
        style={[
          styles.panel,
          { paddingBottom: insets.bottom + (isWeb ? 36 : 28) },
        ]}
      >
        <View style={styles.inspirationCard}>
          <Text style={styles.inspiration}>{t("cover_inspiration")}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.buttonsRow}>
          <Pressable
            style={({ pressed }) => [
              styles.langButton,
              pressed && styles.langButtonPressed,
            ]}
            onPress={() => handleEnter("en")}
          >
            <Text style={styles.langButtonText}>{t("cover_enter_en")}</Text>
          </Pressable>

          <View style={{ width: 12 }} />

          <Pressable
            style={({ pressed }) => [
              styles.langButton,
              pressed && styles.langButtonPressed,
            ]}
            onPress={() => handleEnter("es-ar")}
          >
            <Text style={styles.langButtonText}>{t("cover_enter_es")}</Text>
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#02000E",
  },
  clip: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  scrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "32%",
  },
  panel: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 26,
    paddingTop: 6,
    gap: 10,
    alignItems: "center",
  },
  inspirationCard: {
    backgroundColor: "rgba(0,0,0,0.38)",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 13,
    width: "100%",
  },
  inspiration: {
    fontFamily: "Inter_500Medium",
    fontSize: 13.5,
    lineHeight: 21,
    textAlign: "center",
    color: "#E8C97A",
    letterSpacing: 0.15,
  },
  divider: {
    width: 52,
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,210,31,0.40)",
  },
  buttonsRow: {
    flexDirection: "row",
    width: "100%",
  },
  langButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(8,4,28,0.65)",
    borderWidth: 1,
    borderColor: "rgba(255,210,31,0.38)",
  },
  langButtonPressed: {
    backgroundColor: "rgba(255,210,31,0.16)",
    borderColor: "rgba(255,210,31,0.78)",
  },
  langButtonText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15.5,
    color: "#F7F1E3",
    letterSpacing: 0.3,
  },
});
