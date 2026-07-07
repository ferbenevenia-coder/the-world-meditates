import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import { Animated, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useLanguage } from "@/context/LanguageContext";

const STARS: { x: number; y: number; size: number; opacity: number }[] = [
  { x: 0.06, y: 0.04, size: 1.5, opacity: 0.9 },
  { x: 0.18, y: 0.02, size: 1,   opacity: 0.7 },
  { x: 0.32, y: 0.07, size: 2,   opacity: 0.8 },
  { x: 0.48, y: 0.03, size: 1,   opacity: 0.6 },
  { x: 0.61, y: 0.06, size: 1.5, opacity: 0.9 },
  { x: 0.74, y: 0.02, size: 2,   opacity: 0.7 },
  { x: 0.88, y: 0.05, size: 1,   opacity: 0.8 },
  { x: 0.12, y: 0.12, size: 1,   opacity: 0.5 },
  { x: 0.27, y: 0.10, size: 2.5, opacity: 0.9 },
  { x: 0.55, y: 0.14, size: 1.5, opacity: 0.7 },
  { x: 0.79, y: 0.11, size: 1,   opacity: 0.6 },
  { x: 0.93, y: 0.16, size: 2,   opacity: 0.8 },
  { x: 0.04, y: 0.22, size: 1.5, opacity: 0.7 },
  { x: 0.39, y: 0.19, size: 1,   opacity: 0.5 },
  { x: 0.66, y: 0.23, size: 2,   opacity: 0.9 },
  { x: 0.85, y: 0.26, size: 1.5, opacity: 0.6 },
  { x: 0.22, y: 0.31, size: 1,   opacity: 0.8 },
  { x: 0.50, y: 0.28, size: 2.5, opacity: 0.7 },
  { x: 0.96, y: 0.34, size: 1,   opacity: 0.5 },
  { x: 0.09, y: 0.44, size: 2,   opacity: 0.8 },
  { x: 0.90, y: 0.48, size: 1.5, opacity: 0.7 },
  { x: 0.03, y: 0.58, size: 1,   opacity: 0.5 },
  { x: 0.95, y: 0.62, size: 2,   opacity: 0.6 },
  { x: 0.07, y: 0.70, size: 1.5, opacity: 0.4 },
  { x: 0.92, y: 0.75, size: 1,   opacity: 0.4 },
];

function StarField({ width, height }: { width: number; height: number }) {
  if (!width || !height) return null;
  return (
    <>
      {STARS.map((s, i) => (
        <View
          key={i}
          style={{
            position: "absolute",
            left: s.x * width - s.size / 2,
            top: s.y * height - s.size / 2,
            width: s.size,
            height: s.size,
            borderRadius: s.size / 2,
            backgroundColor: "#FFFFFF",
            opacity: s.opacity,
            pointerEvents: "none",
          } as any}
        />
      ))}
    </>
  );
}

function MeditatorFigure({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <View
      style={[
        styles.meditatorWrap,
        isLeft ? styles.meditatorLeft : styles.meditatorRight,
      ]}
    >
      <View style={styles.meditatorHead} />
      <View style={styles.meditatorBody} />
      <View style={styles.meditatorBase} />
    </View>
  );
}

export function CoverScreen() {
  const { enterApp, t } = useLanguage();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";

  const pulseAnim = useRef(new Animated.Value(0.88)).current;
  const glowAnim  = useRef(new Animated.Value(0.4)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 1200, useNativeDriver: true }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.06, duration: 3400, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.88, duration: 3400, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 0.80, duration: 3400, useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0.4,  duration: 3400, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.screen}>
      {/* Deep space gradient */}
      <LinearGradient
        colors={["#000000", "#020115", "#050228", "#010010"]}
        locations={[0, 0.3, 0.65, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Star field */}
      <View style={[StyleSheet.absoluteFill, { overflow: "hidden" }]}>
        <StarField width={400} height={900} />
      </View>

      {/* Main content — fade in */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            paddingTop: insets.top + (isWeb ? 50 : 24),
            paddingBottom: insets.bottom + (isWeb ? 32 : 24),
          },
        ]}
      >
        {/* ── Cosmic scene (top ~40% of screen) ── */}
        <View style={styles.cosmicSection}>
          <Animated.View style={[styles.earthHalo3, { opacity: glowAnim }]} />
          <Animated.View style={[styles.earthHalo2, { opacity: glowAnim }]} />

          <MeditatorFigure side="left" />

          <Animated.View style={[styles.earthWrap, { transform: [{ scale: pulseAnim }] }]}>
            <LinearGradient
              colors={["#0047CC", "#0093CC", "#00BF8F", "#003A7A"]}
              locations={[0, 0.35, 0.72, 1]}
              start={{ x: 0.3, y: 0 }}
              end={{ x: 0.7, y: 1 }}
              style={styles.earth}
            />
            {/* Gold top shimmer */}
            <LinearGradient
              colors={["rgba(255,210,80,0.52)", "transparent"]}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={styles.earthTopGlow}
            />
            {/* Inner specular highlight */}
            <View style={styles.earthHighlight} />
          </Animated.View>

          <MeditatorFigure side="right" />
        </View>

        {/* Gold horizontal light */}
        <LinearGradient
          colors={["transparent", "rgba(255,200,60,0.22)", "rgba(255,200,60,0.45)", "rgba(255,200,60,0.22)", "transparent"]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.lightBar}
        />

        {/* ── Title ── */}
        <View style={styles.titleBlock}>
          <Text style={styles.titleBrand}>THE WORLD MEDITATES</Text>
          <View style={styles.titleDivider} />
          <Text style={styles.tagline}>{t("cover_tagline")}</Text>
        </View>

        {/* Flexible spacer pushes buttons to bottom */}
        <View style={styles.spacer} />

        {/* ── Gurudev inspiration ── */}
        <Text style={styles.inspirationText}>{t("cover_inspiration")}</Text>

        {/* ── Language buttons ── */}
        <View style={styles.buttonsSection}>
          <Pressable
            onPress={() => enterApp("en")}
            style={({ pressed }) => [styles.langBtn, pressed && { opacity: 0.72 }]}
          >
            <LinearGradient
              colors={["rgba(255,200,60,0.20)", "rgba(255,200,60,0.08)"]}
              style={styles.langBtnInner}
            >
              <Text style={styles.langBtnText}>English</Text>
            </LinearGradient>
          </Pressable>

          <Pressable
            onPress={() => enterApp("es-ar")}
            style={({ pressed }) => [styles.langBtn, pressed && { opacity: 0.72 }]}
          >
            <LinearGradient
              colors={["rgba(255,200,60,0.20)", "rgba(255,200,60,0.08)"]}
              style={styles.langBtnInner}
            >
              <Text style={styles.langBtnText}>Español</Text>
            </LinearGradient>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}

const EARTH_SIZE = 130;
const HALO2_SIZE = EARTH_SIZE + 54;
const HALO3_SIZE = EARTH_SIZE + 114;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#000000",
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 28,
    gap: 0,
  },

  // Cosmic scene
  cosmicSection: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    width: "100%",
    marginBottom: 18,
  },
  earthHalo3: {
    position: "absolute",
    width: HALO3_SIZE,
    height: HALO3_SIZE,
    borderRadius: HALO3_SIZE / 2,
    backgroundColor: "rgba(0, 120, 200, 0.07)",
    alignSelf: "center",
  },
  earthHalo2: {
    position: "absolute",
    width: HALO2_SIZE,
    height: HALO2_SIZE,
    borderRadius: HALO2_SIZE / 2,
    backgroundColor: "rgba(0, 180, 160, 0.10)",
    alignSelf: "center",
  },
  earthWrap: {
    width: EARTH_SIZE,
    height: EARTH_SIZE,
    borderRadius: EARTH_SIZE / 2,
    overflow: "hidden",
  },
  earth: {
    width: EARTH_SIZE,
    height: EARTH_SIZE,
    borderRadius: EARTH_SIZE / 2,
  },
  earthTopGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: EARTH_SIZE * 0.48,
    borderTopLeftRadius: EARTH_SIZE / 2,
    borderTopRightRadius: EARTH_SIZE / 2,
  },
  earthHighlight: {
    position: "absolute",
    top: 14,
    left: 18,
    width: 22,
    height: 13,
    borderRadius: 6,
    backgroundColor: "rgba(255,255,255,0.20)",
    transform: [{ rotate: "-30deg" }],
  },

  // Meditators
  meditatorWrap: {
    alignItems: "center",
    zIndex: 1,
  },
  meditatorLeft: {
    transform: [{ rotate: "-8deg" }],
    marginRight: -14,
    marginBottom: 4,
  },
  meditatorRight: {
    transform: [{ rotate: "8deg" }],
    marginLeft: -14,
    marginBottom: 4,
  },
  meditatorHead: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "rgba(255, 210, 80, 0.88)",
    marginBottom: 3,
  },
  meditatorBody: {
    width: 40,
    height: 22,
    borderRadius: 12,
    backgroundColor: "rgba(255, 200, 60, 0.55)",
  },
  meditatorBase: {
    width: 48,
    height: 5,
    borderRadius: 3,
    backgroundColor: "rgba(255, 200, 60, 0.22)",
    marginTop: 2,
  },

  // Light bar
  lightBar: {
    width: "88%",
    height: 1,
    marginBottom: 22,
  },

  // Title block
  titleBlock: {
    alignItems: "center",
    gap: 10,
  },
  titleBrand: {
    fontFamily: "Inter_700Bold",
    fontSize: 21,
    letterSpacing: 3,
    color: "#FFD84A",
    textAlign: "center",
  },
  titleDivider: {
    width: 44,
    height: 1,
    backgroundColor: "rgba(255, 200, 60, 0.40)",
  },
  tagline: {
    fontFamily: "Inter_400Regular",
    fontSize: 13.5,
    letterSpacing: 1.2,
    color: "rgba(255, 230, 140, 0.70)",
    textAlign: "center",
  },

  spacer: { flex: 1 },

  // Inspiration
  inspirationText: {
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    fontSize: 11.5,
    lineHeight: 18,
    textAlign: "center",
    color: "rgba(255, 225, 140, 0.52)",
    letterSpacing: 0.3,
    paddingHorizontal: 16,
    marginBottom: 20,
  },

  // Buttons
  buttonsSection: {
    width: "100%",
    gap: 12,
  },
  langBtn: {
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 200, 60, 0.38)",
  },
  langBtnInner: {
    paddingVertical: 17,
    alignItems: "center",
  },
  langBtnText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    color: "#FFD84A",
    letterSpacing: 0.8,
  },
});
