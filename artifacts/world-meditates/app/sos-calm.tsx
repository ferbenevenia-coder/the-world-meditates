import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassCard } from "@/components/GlassCard";
import { PillButton } from "@/components/PillButton";
import { useLanguage } from "@/context/LanguageContext";

// ─── Breath cycle ─────────────────────────────────────────────────────────────

type Phase = "inhale" | "hold_in" | "exhale" | "hold_out";

const PHASES: { phase: Phase; secs: number }[] = [
  { phase: "inhale",   secs: 4 },
  { phase: "hold_in",  secs: 4 },
  { phase: "exhale",   secs: 6 },
  { phase: "hold_out", secs: 2 },
];

const PHASE_LABEL: Record<Phase, { en: string; es: string }> = {
  inhale:   { en: "Inhale",  es: "Inhalá"  },
  hold_in:  { en: "Hold",    es: "Retené"  },
  exhale:   { en: "Exhale",  es: "Exhalá"  },
  hold_out: { en: "Hold",    es: "Retené"  },
};

// Target breath size: 0 = contracted, 1 = expanded
const PHASE_TARGET: Record<Phase, number> = {
  inhale:   1,
  hold_in:  1,
  exhale:   0,
  hold_out: 0,
};

function useBreathCycle(active: boolean) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secsLeft, setSecsLeft]     = useState(PHASES[0].secs);
  const phaseRef = useRef(phaseIndex);
  phaseRef.current = phaseIndex;

  // Tick every second
  useEffect(() => {
    if (!active) {
      setPhaseIndex(0);
      setSecsLeft(PHASES[0].secs);
      return;
    }
    const id = setInterval(() => {
      setSecsLeft((prev) => {
        if (prev <= 1) {
          const next = (phaseRef.current + 1) % PHASES.length;
          setPhaseIndex(next);
          return PHASES[next].secs;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [active]);

  return { phase: PHASES[phaseIndex].phase, secsLeft, phaseIndex };
}

// ─── Animated breathing circle ────────────────────────────────────────────────

const ORB_MIN = 100;
const ORB_MAX = 190;

function BreathCircle({ phase, secsLeft, es }: { phase: Phase; secsLeft: number; es: boolean }) {
  const size  = useSharedValue(0);
  const prev  = useRef<Phase | null>(null);

  useEffect(() => {
    if (prev.current === phase) return;
    prev.current = phase;
    const target = PHASE_TARGET[phase];
    const dur =
      phase === "inhale"   ? 4000 :
      phase === "exhale"   ? 6000 : 80;
    size.value = withTiming(target, { duration: dur, easing: Easing.inOut(Easing.sin) });
  }, [phase]);

  const circleStyle = useAnimatedStyle(() => {
    const s = interpolate(size.value, [0, 1], [ORB_MIN, ORB_MAX]);
    return { width: s, height: s, borderRadius: s / 2 };
  });
  const glowStyle = useAnimatedStyle(() => {
    const g = interpolate(size.value, [0, 1], [ORB_MIN + 28, ORB_MAX + 44]);
    return { width: g, height: g, borderRadius: g / 2, opacity: interpolate(size.value, [0, 1], [0.25, 0.55]) };
  });

  const label = PHASE_LABEL[phase];

  return (
    <View style={orbStyles.wrap}>
      <Animated.View style={[orbStyles.glow, glowStyle]} />
      <Animated.View style={[orbStyles.circle, circleStyle]}>
        <Text style={orbStyles.phaseLabel}>{es ? label.es : label.en}</Text>
        <Text style={orbStyles.countdown}>{secsLeft}</Text>
      </Animated.View>
    </View>
  );
}

const orbStyles = StyleSheet.create({
  wrap:       { alignItems: "center", justifyContent: "center", height: 240 },
  glow:       { position: "absolute", backgroundColor: "rgba(237,185,100,0.10)", borderWidth: 1, borderColor: "rgba(237,185,100,0.18)" },
  circle:     { alignItems: "center", justifyContent: "center", gap: 2, backgroundColor: "rgba(245,213,155,0.16)", borderWidth: 1.5, borderColor: "rgba(245,213,155,0.45)" },
  phaseLabel: { fontFamily: "Inter_600SemiBold", fontSize: 15, color: "#F7F1E3", letterSpacing: 1 },
  countdown:  { fontFamily: "Inter_700Bold", fontSize: 38, color: "#EDD8A0", lineHeight: 44 },
});

// ─── Content data ─────────────────────────────────────────────────────────────

const MOODS: { en: string; es: string }[] = [
  { en: "Anxious",     es: "Ansioso/a"      },
  { en: "Afraid",      es: "Con miedo"       },
  { en: "Overwhelmed", es: "Sobrepasado/a"   },
  { en: "Sad",         es: "Triste"          },
  { en: "Panicked",    es: "En pánico"       },
  { en: "I don't know",es: "No sé"           },
];

const SENSES: { icon: keyof typeof Feather.glyphMap; en: string; es: string }[] = [
  { icon: "volume-2", en: "Listen: What sounds are present right now?",                  es: "Escuchá: ¿Qué sonidos están presentes ahora?" },
  { icon: "activity", en: "Feel: What part of your body touches the floor, chair, or bed?", es: "Sentí: ¿Qué parte del cuerpo toca el piso, la silla o la cama?" },
  { icon: "droplet",  en: "Taste: Is there saliva? What taste is in your mouth?",        es: "Saboreá: ¿Hay saliva? ¿Qué gusto tiene tu boca?" },
  { icon: "wind",     en: "Smell: What scent is present right now?",                     es: "Olfateá: ¿Qué aroma hay en este momento?" },
  { icon: "eye",      en: "Look: If your eyes are open, gently name something you see.", es: "Mirá: Si tenés los ojos abiertos, nombrá suavemente algo que ves." },
];

// ─── Main screen ─────────────────────────────────────────────────────────────

export default function SOSCalmScreen() {
  const { lang } = useLanguage();
  const insets   = useSafeAreaInsets();
  const isWeb    = Platform.OS === "web";
  const es       = lang === "es-ar";

  // Mood
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  // Accordion
  const [openStep, setOpenStep] = useState<1 | 2 | 3 | null>(null);
  const toggleStep = (n: 1 | 2 | 3) => setOpenStep((prev) => (prev === n ? null : n));

  // Step 1 — Grounding timer
  const [groundActive,   setGroundActive]   = useState(false);
  const [groundSecs,     setGroundSecs]     = useState(60);
  const [groundDone,     setGroundDone]     = useState(false);

  useEffect(() => {
    if (!groundActive) return;
    if (groundSecs <= 0) { setGroundActive(false); setGroundDone(true); return; }
    const id = setInterval(() => setGroundSecs((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [groundActive, groundSecs]);

  const resetGround = () => { setGroundSecs(60); setGroundDone(false); setGroundActive(false); };

  // Step 2 — Breathing
  const [breathActive, setBreathActive] = useState(false);
  const [breathMode,   setBreathMode]   = useState<"visual" | "audio">("visual");
  const { phase, secsLeft }             = useBreathCycle(breathActive);

  return (
    <LinearGradient
      colors={["#12082A", "#2A1850", "#4A2A5E"]}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={S.screen}
    >
      <ScrollView
        contentContainerStyle={[
          S.scroll,
          { paddingTop: insets.top + (isWeb ? 67 : 24), paddingBottom: insets.bottom + (isWeb ? 60 : 40) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Close */}
        <View style={S.topRow}>
          <Pressable onPress={() => router.back()} style={S.closeBtn} testID="sos-back">
            <Feather name="x" size={20} color="#F7F1E3" />
          </Pressable>
        </View>

        {/* Title */}
        <View style={S.header}>
          <Text style={S.eyebrow}>{es ? "SOS CALMA" : "SOS CALM"}</Text>
          <Text style={S.title}>{es ? "Volvé al cuerpo" : "Return to the body"}</Text>
          <Text style={S.lead}>
            {es
              ? "Un refugio inmediato para cuando la mente se desborda."
              : "An immediate refuge for when the mind overflows."}
          </Text>
        </View>

        {/* ── Mood check ─────────────────────────────────────────────────── */}
        <GlassCard style={S.moodCard}>
          <Text style={S.moodQ}>{es ? "¿Cómo estás ahora?" : "How are you right now?"}</Text>
          <View style={S.moodGrid}>
            {MOODS.map((m) => {
              const label    = es ? m.es : m.en;
              const selected = selectedMood === label;
              return (
                <Pressable
                  key={m.en}
                  onPress={() => setSelectedMood(label)}
                  style={[
                    S.moodChip,
                    { backgroundColor: selected ? "rgba(237,185,100,0.22)" : "rgba(255,255,255,0.07)", borderColor: selected ? "#EDD8A0" : "rgba(255,255,255,0.14)" },
                  ]}
                >
                  <Text style={[S.moodChipText, { color: selected ? "#EDD8A0" : "#F7F1E3" }]}>{label}</Text>
                </Pressable>
              );
            })}
          </View>
          {selectedMood && (
            <Text style={S.moodResponse}>
              {es ? "Empecemos por volver a los sentidos." : "Let's begin by returning to the senses."}
            </Text>
          )}
        </GlassCard>

        <Text style={S.supportPhrase}>
          {es ? "Estoy acá con vos. Un respiro a la vez." : "I am here with you. One breath at a time."}
        </Text>

        {/* ── Step 1 — Return to senses ──────────────────────────────────── */}
        <Pressable onPress={() => toggleStep(1)} style={[S.stepHeader, { borderColor: openStep === 1 ? "#EDD8A0" : "rgba(255,255,255,0.15)" }]}>
          <View style={[S.stepBadge, { backgroundColor: openStep === 1 ? "#EDD8A0" : "rgba(255,255,255,0.12)" }]}>
            <Text style={[S.stepBadgeNum, { color: openStep === 1 ? "#12082A" : "#EDD8A0" }]}>1</Text>
          </View>
          <View style={S.stepHeaderText}>
            <Text style={S.stepTitle}>{es ? "Volver a los sentidos" : "Return to the senses"}</Text>
            <Text style={S.stepSub}>{es ? "Antes de respirar, volvemos al presente." : "Before breathing, return to the present."}</Text>
          </View>
          <Feather name={openStep === 1 ? "chevron-up" : "chevron-down"} size={18} color="rgba(247,241,227,0.55)" />
        </Pressable>

        {openStep === 1 && (
          <GlassCard style={S.stepBody}>
            <Text style={S.stepDesc}>
              {es
                ? "Durante 60 segundos, conectá con lo que está pasando ahora. No tenés que resolver nada. Solo volver a sentir."
                : "For 60 seconds, connect with what is happening now. You do not have to solve anything. Just return to feeling."}
            </Text>

            {SENSES.map((s, i) => (
              <View key={i} style={S.senseRow}>
                <View style={S.senseIcon}>
                  <Feather name={s.icon} size={14} color="#EDD8A0" />
                </View>
                <Text style={S.senseText}>{es ? s.es : s.en}</Text>
              </View>
            ))}

            {/* Timer display */}
            {(groundActive || groundDone) && (
              <View style={S.timerBlock}>
                {groundActive ? (
                  <>
                    <Text style={S.timerNum}>{groundSecs}</Text>
                    <Text style={S.timerLabel}>{es ? "segundos" : "seconds"}</Text>
                  </>
                ) : (
                  <Text style={S.timerDone}>
                    {es ? "✓ Completado. Bien hecho." : "✓ Complete. Well done."}
                  </Text>
                )}
              </View>
            )}

            <PillButton
              label={
                groundActive ? (es ? "Detener" : "Stop") :
                groundDone   ? (es ? "Repetir" : "Repeat") :
                               (es ? "Empezar 60 segundos" : "Start 60 seconds")
              }
              icon={groundActive ? "pause" : "play"}
              onPress={() => {
                if (groundActive)    setGroundActive(false);
                else if (groundDone) resetGround();
                else                 setGroundActive(true);
              }}
            />
          </GlassCard>
        )}

        {/* ── Step 2 — Ujjayi breath ─────────────────────────────────────── */}
        <Pressable onPress={() => toggleStep(2)} style={[S.stepHeader, { borderColor: openStep === 2 ? "#EDD8A0" : "rgba(255,255,255,0.15)" }]}>
          <View style={[S.stepBadge, { backgroundColor: openStep === 2 ? "#EDD8A0" : "rgba(255,255,255,0.12)" }]}>
            <Text style={[S.stepBadgeNum, { color: openStep === 2 ? "#12082A" : "#EDD8A0" }]}>2</Text>
          </View>
          <View style={S.stepHeaderText}>
            <Text style={S.stepTitle}>{es ? "Respiración Ujjayi 4-4-6-2" : "Ujjayi Breath 4-4-6-2"}</Text>
            <Text style={S.stepSub}>{es ? "Inhalá 4 · Retené 4 · Exhalá 6 · Retené 2" : "Inhale 4 · Hold 4 · Exhale 6 · Hold 2"}</Text>
          </View>
          <Feather name={openStep === 2 ? "chevron-up" : "chevron-down"} size={18} color="rgba(247,241,227,0.55)" />
        </Pressable>

        {openStep === 2 && (
          <GlassCard style={S.stepBody}>
            {/* Mode toggle */}
            <View style={S.modeRow}>
              {(["visual", "audio"] as const).map((mode) => {
                const active = breathMode === mode;
                const label  = mode === "visual"
                  ? (es ? "Ver guía visual" : "Watch visual guide")
                  : (es ? "Cerrar los ojos y escuchar" : "Close your eyes and listen");
                const icon: keyof typeof Feather.glyphMap = mode === "visual" ? "eye" : "headphones";
                return (
                  <Pressable
                    key={mode}
                    onPress={() => setBreathMode(mode)}
                    style={[
                      S.modeBtn,
                      { backgroundColor: active ? "rgba(237,185,100,0.18)" : "transparent", borderColor: active ? "#EDD8A0" : "rgba(255,255,255,0.15)" },
                    ]}
                  >
                    <Feather name={icon} size={13} color={active ? "#EDD8A0" : "rgba(247,241,227,0.55)"} />
                    <Text style={[S.modeBtnText, { color: active ? "#EDD8A0" : "rgba(247,241,227,0.55)" }]}>{label}</Text>
                  </Pressable>
                );
              })}
            </View>

            {breathMode === "visual" ? (
              <>
                <BreathCircle phase={phase} secsLeft={secsLeft} es={es} />

                <Text style={S.ujjayiTip}>
                  {es
                    ? "Ujjayi suave: llevá la atención a la garganta y dejá que la respiración suene como una ola interna."
                    : "Soft Ujjayi: bring attention to the throat and let the breath sound like an inner ocean wave."}
                </Text>

                {/* Soft mode */}
                <View style={S.softCard}>
                  <Text style={S.softTitle}>{es ? "Modo suave" : "Soft mode"}</Text>
                  <Text style={S.softText}>
                    {es
                      ? "Si retener te incomoda, hacé solo inhalo 4 y exhalo 6. Sin pausas."
                      : "If holding feels uncomfortable, simply inhale for 4 and exhale for 6. No pauses."}
                  </Text>
                </View>

                <PillButton
                  label={breathActive ? (es ? "Detener" : "Stop") : (es ? "Iniciar respiración" : "Start breathing")}
                  icon={breathActive ? "pause" : "wind"}
                  onPress={() => setBreathActive((v) => !v)}
                />
              </>
            ) : (
              <View style={S.audioBlock}>
                <View style={S.audioIconWrap}>
                  <Feather name="headphones" size={26} color="#EDD8A0" />
                </View>
                <Text style={S.voiceText}>
                  {es
                    ? "\"Inhalá por cuatro… retené… exhalá lento por seis… descansá… volvemos a inhalar.\""
                    : "\"Inhale for four… hold… exhale slowly for six… rest… inhale again.\""}
                </Text>
                <Text style={S.audioSoon}>
                  {es ? "Audio guía próximamente" : "Guided audio coming soon"}
                </Text>
                <Pressable style={S.mockPlayBtn}>
                  <Feather name="play" size={20} color="#12082A" />
                </Pressable>
              </View>
            )}
          </GlassCard>
        )}

        {/* ── Step 3 — SOS Meditation ────────────────────────────────────── */}
        <Pressable onPress={() => toggleStep(3)} style={[S.stepHeader, { borderColor: openStep === 3 ? "#EDD8A0" : "rgba(255,255,255,0.15)" }]}>
          <View style={[S.stepBadge, { backgroundColor: openStep === 3 ? "#EDD8A0" : "rgba(255,255,255,0.12)" }]}>
            <Text style={[S.stepBadgeNum, { color: openStep === 3 ? "#12082A" : "#EDD8A0" }]}>3</Text>
          </View>
          <View style={S.stepHeaderText}>
            <Text style={S.stepTitle}>{es ? "Meditación SOS" : "SOS Meditation"}</Text>
            <Text style={S.stepSub}>{es ? "Una práctica corta para bajar la intensidad." : "A short practice to finish lowering the intensity."}</Text>
          </View>
          <Feather name={openStep === 3 ? "chevron-up" : "chevron-down"} size={18} color="rgba(247,241,227,0.55)" />
        </Pressable>

        {openStep === 3 && (
          <GlassCard style={S.stepBody}>
            <Text style={S.stepDesc}>
              {es
                ? "Cuando ya conectaste con tus sentidos y regulaste la respiración, esta meditación breve te ayuda a volver a tu centro."
                : "After connecting with your senses and regulating your breath, this short meditation helps you return to your center."}
            </Text>

            <View style={S.meditCard}>
              <View style={S.meditIconRow}>
                <View style={S.meditIconWrap}>
                  <Feather name="moon" size={18} color="#EDD8A0" />
                </View>
                <View style={{ gap: 2 }}>
                  <Text style={S.meditTitle}>{es ? "Volver a mí" : "Return to myself"}</Text>
                  <Text style={S.meditSub}>{es ? "Meditación SOS · 3 minutos" : "3-minute SOS meditation"}</Text>
                </View>
              </View>
              <Text style={S.audioSoon}>{es ? "Audio guía próximamente" : "Guided audio coming soon"}</Text>
              <PillButton label={es ? "Escuchar meditación" : "Listen to meditation"} icon="play" variant="outline" />
            </View>
          </GlassCard>
        )}

        {/* ── Closing ────────────────────────────────────────────────────── */}
        <View style={S.closingBlock}>
          <Text style={S.closingText}>
            {es
              ? "No tenés que resolver todo ahora.\nVolvé al cuerpo. Volvé al presente."
              : "You do not have to solve everything now.\nReturn to the body. Return to the present."}
          </Text>
          <Text style={S.closingSub}>
            {es ? "Tu sistema puede bajar. Vamos despacio." : "Your system can settle. Let's go slowly."}
          </Text>
        </View>

        {/* ── Safety ─────────────────────────────────────────────────────── */}
        <Text style={S.disclaimer}>
          {es
            ? "Si estás en peligro inmediato, contactá a los servicios de emergencia locales. Esta práctica no reemplaza ayuda médica o profesional."
            : "If you are in immediate danger, contact local emergency services. This practice does not replace medical or professional help."}
        </Text>
      </ScrollView>
    </LinearGradient>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const CREAM   = "#F7F1E3";
const GOLD    = "#EDD8A0";
const DIM     = "rgba(247,241,227,0.65)";
const GLASS   = "rgba(255,255,255,0.07)";
const BORDER  = "rgba(255,255,255,0.13)";

const S = StyleSheet.create({
  screen:       { flex: 1 },
  scroll:       { paddingHorizontal: 20, gap: 20 },
  topRow:       { flexDirection: "row", justifyContent: "flex-end" },
  closeBtn:     { width: 38, height: 38, borderRadius: 19, backgroundColor: "rgba(255,255,255,0.10)", alignItems: "center", justifyContent: "center" },

  header:       { gap: 8 },
  eyebrow:      { fontFamily: "Inter_600SemiBold", fontSize: 11.5, letterSpacing: 1.6, color: GOLD },
  title:        { fontFamily: "Inter_700Bold", fontSize: 28, lineHeight: 34, color: CREAM },
  lead:         { fontFamily: "Inter_400Regular", fontSize: 14.5, lineHeight: 21, color: DIM },

  // Mood
  moodCard:     { gap: 14, backgroundColor: GLASS, borderColor: BORDER },
  moodQ:        { fontFamily: "Inter_600SemiBold", fontSize: 15, color: CREAM },
  moodGrid:     { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  moodChip:     { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, borderWidth: 1 },
  moodChipText: { fontFamily: "Inter_500Medium", fontSize: 13 },
  moodResponse: { fontFamily: "Inter_500Medium", fontSize: 13.5, color: GOLD, fontStyle: "italic" },

  supportPhrase:{ fontFamily: "Inter_400Regular", fontSize: 13, color: DIM, textAlign: "center", fontStyle: "italic" },

  // Steps
  stepHeader:   { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: GLASS, borderRadius: 18, borderWidth: 1, padding: 16 },
  stepBadge:    { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  stepBadgeNum: { fontFamily: "Inter_700Bold", fontSize: 14 },
  stepHeaderText:{ flex: 1, gap: 2 },
  stepTitle:    { fontFamily: "Inter_600SemiBold", fontSize: 14.5, color: CREAM },
  stepSub:      { fontFamily: "Inter_400Regular", fontSize: 12, color: DIM },
  stepBody:     { gap: 16, backgroundColor: GLASS, borderColor: BORDER },
  stepDesc:     { fontFamily: "Inter_400Regular", fontSize: 13.5, lineHeight: 21, color: DIM },

  // Senses
  senseRow:     { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  senseIcon:    { width: 28, height: 28, borderRadius: 14, backgroundColor: "rgba(237,185,100,0.15)", alignItems: "center", justifyContent: "center", marginTop: 1 },
  senseText:    { flex: 1, fontFamily: "Inter_400Regular", fontSize: 13.5, color: CREAM, lineHeight: 20 },

  // Timer
  timerBlock:   { alignItems: "center", paddingVertical: 6 },
  timerNum:     { fontFamily: "Inter_700Bold", fontSize: 48, color: GOLD, lineHeight: 52 },
  timerLabel:   { fontFamily: "Inter_400Regular", fontSize: 13, color: DIM },
  timerDone:    { fontFamily: "Inter_600SemiBold", fontSize: 14, color: GOLD },

  // Breathing modes
  modeRow:      { flexDirection: "row", gap: 8 },
  modeBtn:      { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, borderRadius: 12, borderWidth: 1, paddingVertical: 10, paddingHorizontal: 6 },
  modeBtnText:  { fontFamily: "Inter_500Medium", fontSize: 11.5 },

  ujjayiTip:    { fontFamily: "Inter_400Regular", fontSize: 12.5, lineHeight: 19, color: DIM, textAlign: "center", fontStyle: "italic" },

  softCard:     { backgroundColor: "rgba(237,185,100,0.07)", borderRadius: 14, borderWidth: 1, borderColor: "rgba(237,185,100,0.20)", padding: 14, gap: 6 },
  softTitle:    { fontFamily: "Inter_600SemiBold", fontSize: 13, color: GOLD },
  softText:     { fontFamily: "Inter_400Regular", fontSize: 12.5, lineHeight: 19, color: DIM },

  // Audio mode
  audioBlock:   { alignItems: "center", gap: 14, paddingVertical: 10 },
  audioIconWrap:{ width: 56, height: 56, borderRadius: 28, backgroundColor: "rgba(237,185,100,0.12)", alignItems: "center", justifyContent: "center" },
  voiceText:    { fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22, color: CREAM, textAlign: "center", fontStyle: "italic", paddingHorizontal: 8 },
  audioSoon:    { fontFamily: "Inter_400Regular", fontSize: 11.5, color: DIM, textAlign: "center" },
  mockPlayBtn:  { width: 52, height: 52, borderRadius: 26, backgroundColor: GOLD, alignItems: "center", justifyContent: "center" },

  // Meditation
  meditCard:    { gap: 12 },
  meditIconRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  meditIconWrap:{ width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(237,185,100,0.14)", alignItems: "center", justifyContent: "center" },
  meditTitle:   { fontFamily: "Inter_700Bold", fontSize: 16, color: CREAM },
  meditSub:     { fontFamily: "Inter_400Regular", fontSize: 12.5, color: DIM },

  // Closing
  closingBlock: { alignItems: "center", gap: 6, paddingHorizontal: 16 },
  closingText:  { fontFamily: "Inter_500Medium", fontSize: 15, lineHeight: 23, color: CREAM, textAlign: "center" },
  closingSub:   { fontFamily: "Inter_400Regular", fontSize: 13, color: DIM, textAlign: "center" },

  disclaimer:   { fontFamily: "Inter_400Regular", fontSize: 11, lineHeight: 16, textAlign: "center", color: "rgba(247,241,227,0.42)", paddingHorizontal: 6 },
});
