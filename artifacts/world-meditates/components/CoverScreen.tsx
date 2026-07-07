import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import {
  Animated,
  ImageBackground,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useLanguage } from "@/context/LanguageContext";

const COVER_IMAGE = require("../assets/images/cover.png");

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
      <ImageBackground
        source={COVER_IMAGE}
        style={styles.image}
        resizeMode="cover"
      >
        {/* Bottom gradient overlay — ensures text is readable over the image */}
        <LinearGradient
          colors={["transparent", "rgba(2,0,12,0.55)", "rgba(2,0,12,0.88)"]}
          locations={[0.45, 0.72, 1]}
          style={styles.overlay}
        />

        {/* Bottom content area */}
        <View
          style={[
            styles.bottom,
            { paddingBottom: insets.bottom + (isWeb ? 36 : 32) },
          ]}
        >
          {/* Inspiration text */}
          <Text style={styles.inspiration}>{t("cover_inspiration")}</Text>

          {/* Thin gold divider */}
          <View style={styles.divider} />

          {/* Language buttons */}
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

            <View style={styles.buttonGap} />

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
      </ImageBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
  },
  image: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  bottom: {
    paddingHorizontal: 26,
    gap: 16,
    alignItems: "center",
  },
  inspiration: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    color: "rgba(247,241,227,0.55)",
    fontStyle: "italic",
    paddingHorizontal: 6,
  },
  divider: {
    width: 56,
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,210,31,0.45)",
  },
  buttonsRow: {
    flexDirection: "row",
    width: "100%",
  },
  buttonGap: {
    width: 12,
  },
  langButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(8,4,28,0.60)",
    borderWidth: 1,
    borderColor: "rgba(255,210,31,0.40)",
  },
  langButtonPressed: {
    backgroundColor: "rgba(255,210,31,0.18)",
    borderColor: "rgba(255,210,31,0.80)",
  },
  langButtonText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15.5,
    color: "#F7F1E3",
    letterSpacing: 0.3,
  },
});
