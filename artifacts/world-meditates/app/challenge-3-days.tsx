import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

type Day = {
  num: number;
  icon: keyof typeof Feather.glyphMap;
  color: string;
  en: { title: string; body: string };
  es: { title: string; body: string };
};

const DAYS: Day[] = [
  {
    num: 1,
    icon: "wind",
    color: "#84CC16",
    en: { title: "Breathe", body: "Take 5 minutes today to breathe with full presence. Notice the air enter and leave your body. Nothing to fix, only to feel." },
    es: { title: "Respirar", body: "Tomate 5 minutos hoy para respirar con presencia total. Notá cómo el aire entra y sale de tu cuerpo. Nada para arreglar, solo para sentir." },
  },
  {
    num: 2,
    icon: "eye",
    color: "#FACC15",
    en: { title: "Observe", body: "Today, watch your thoughts and emotions like clouds passing by. Don't judge them — just notice them arrive and leave." },
    es: { title: "Observar", body: "Hoy, mirá tus pensamientos y emociones como nubes que pasan. No los juzgues — solo notá cómo llegan y se van." },
  },
  {
    num: 3,
    icon: "sunrise",
    color: "#F97316",
    en: { title: "Integrate", body: "Bring what you noticed into your day. One small change, one kind word to yourself, one grounded breath before reacting." },
    es: { title: "Integrar", body: "Llevá lo que notaste a tu día. Un pequeño cambio, una palabra amable hacia vos, una respiración consciente antes de reaccionar." },
  },
];

export default function Challenge3DaysScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { lang } = useLanguage();
  const es = lang === "es-ar";

  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [reflection, setReflection] = useState("");
  const [shared, setShared] = useState(false);

  const toggleDay = (num: number) => {
    setCompletedDays((prev) => (prev.includes(num) ? prev.filter((d) => d !== num) : [...prev, num]));
  };

  const handleShare = () => {
    if (reflection.trim().length === 0) return;
    setShared(true);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16, borderBottomColor: colors.glassBorder }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={12}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <View style={styles.headerText}>
          <Text style={[styles.headerLabel, { color: "#F97316" }]}>
            {es ? "DESAFÍO" : "CHALLENGE"}
          </Text>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>
            {es ? "Challenge 3 días" : "3-Day Challenge"}
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.intro, { color: colors.mutedForeground }]}>
          {es
            ? "Tres días para observarte, respirar y volver a vos."
            : "Three days to observe yourself, breathe, and return to yourself."}
        </Text>

        {/* Days */}
        {DAYS.map((day) => {
          const content = es ? day.es : day.en;
          const done = completedDays.includes(day.num);
          return (
            <Pressable
              key={day.num}
              onPress={() => toggleDay(day.num)}
              style={[styles.dayCard, { backgroundColor: colors.glass, borderColor: done ? day.color : colors.glassBorder }]}
            >
              <View style={[styles.dayIconWrap, { backgroundColor: day.color + "30" }]}>
                <Feather name={day.icon} size={22} color={day.color} />
              </View>
              <View style={styles.dayBody}>
                <Text style={[styles.dayLabel, { color: day.color }]}>
                  {es ? `Día ${day.num}` : `Day ${day.num}`}
                </Text>
                <Text style={[styles.dayTitle, { color: colors.foreground }]}>{content.title}</Text>
                <Text style={[styles.dayText, { color: colors.mutedForeground }]}>{content.body}</Text>
              </View>
              <Feather
                name={done ? "check-circle" : "circle"}
                size={22}
                color={done ? day.color : colors.glassBorder}
              />
            </Pressable>
          );
        })}

        {/* Reflection */}
        <View style={[styles.reflectionCard, { borderColor: "#F97316" }]}>
          <Text style={[styles.reflectionTitle, { color: colors.foreground }]}>
            {es ? "Contanos tu experiencia" : "Tell us about your experience"}
          </Text>
          <Text style={[styles.reflectionQuestion, { color: colors.mutedForeground }]}>
            {es ? "¿Qué te pasó con este challenge?" : "What happened to you during this challenge?"}
          </Text>
          <Text style={[styles.reflectionQuestion, { color: colors.mutedForeground }]}>
            {es ? "¿De qué te diste cuenta?" : "What did you realize?"}
          </Text>

          <TextInput
            value={reflection}
            onChangeText={setReflection}
            placeholder={es ? "Escribí tu experiencia acá..." : "Write your experience here..."}
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={5}
            style={[
              styles.textInput,
              { backgroundColor: colors.glass, borderColor: colors.glassBorder, color: colors.foreground },
            ]}
          />

          <Pressable
            onPress={handleShare}
            disabled={reflection.trim().length === 0}
            style={[styles.shareBtn, { backgroundColor: "#F97316", opacity: reflection.trim().length === 0 ? 0.5 : 1 }]}
          >
            <Feather name="send" size={16} color="#fff" />
            <Text style={styles.shareBtnText}>
              {es ? "Compartir experiencia" : "Share experience"}
            </Text>
          </Pressable>

          {shared && (
            <Text style={[styles.sharedNote, { color: "#84CC16" }]}>
              {es ? "✓ ¡Gracias por compartir tu experiencia!" : "✓ Thanks for sharing your experience!"}
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen:            { flex: 1 },
  header:            { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 20, paddingBottom: 18, borderBottomWidth: StyleSheet.hairlineWidth },
  backBtn:           { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  headerText:        { gap: 2 },
  headerLabel:       { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 2 },
  headerTitle:       { fontFamily: "Inter_700Bold", fontSize: 22, letterSpacing: -0.3 },
  scroll:            { paddingHorizontal: 20, paddingTop: 24, gap: 14 },
  intro:             { fontFamily: "Inter_400Regular", fontSize: 15, lineHeight: 23, marginBottom: 8 },
  dayCard:           { flexDirection: "row", alignItems: "flex-start", gap: 14, borderRadius: 18, borderWidth: 1.5, padding: 16 },
  dayIconWrap:       { width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  dayBody:           { flex: 1, gap: 4 },
  dayLabel:          { fontFamily: "Inter_700Bold", fontSize: 11, letterSpacing: 1.5 },
  dayTitle:          { fontFamily: "Inter_700Bold", fontSize: 17 },
  dayText:           { fontFamily: "Inter_400Regular", fontSize: 13.5, lineHeight: 20 },
  reflectionCard:    { borderRadius: 20, borderWidth: 1.5, padding: 20, gap: 10, marginTop: 8 },
  reflectionTitle:   { fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: -0.2 },
  reflectionQuestion:{ fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 20, fontStyle: "italic" },
  textInput:         { borderRadius: 14, borderWidth: 1, padding: 14, fontFamily: "Inter_400Regular", fontSize: 14, minHeight: 110, textAlignVertical: "top", marginTop: 6 },
  shareBtn:          { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 16, marginTop: 4 },
  shareBtnText:      { fontFamily: "Inter_700Bold", fontSize: 15, color: "#fff" },
  sharedNote:        { fontFamily: "Inter_600SemiBold", fontSize: 13, textAlign: "center", marginTop: 4 },
});
