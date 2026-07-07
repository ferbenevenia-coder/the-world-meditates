import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import {
  Animated,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useLanguage } from "@/context/LanguageContext";

const COVER_IMAGE = require("../assets/images/cover.png");

// Image is 853×1844 (aspect 0.463). Screen is ~428×844 (aspect 0.507).
// resizeMode="cover" fills edge-to-edge by scaling to fit width,
// cropping only ~10% from top and bottom — both are pure dark space.
// All key artwork (meditators, title, Earth, tagline) stays fully visible.

export function CoverScreen() {
  const { enterApp, t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const handleEnter = (lang: "en" | "es-ar") => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 480,
      useNativeDriver: false,
    }).start(() => enterApp(lang));
  };

  return (
    <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
      {/* Deep space background under the image */}
      <View style={styles.background} />

      {/* Full-bleed wrapper — explicit fill so cover mode works on web */}
      <View style={styles.imageWrapper}>
        <Image
          source={COVER_IMAGE}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* Gradient scrim over the bottom ~40% so the panel is readable */}
      <LinearGradient
        colors={["transparent", "rgba(2,0,14,0.55)", "rgba(2,0,14,0.95)"]}
        locations={[0.38, 0.65, 0.86]}
        style={styles.scrim}
        pointerEvents="none"
      />

      {/* Bottom panel — floats over the lower image region */}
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
  imageWrapper: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  scrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "48%",
  },
  panel: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 26,
    paddingTop: 16,
    gap: 14,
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
