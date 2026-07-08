import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

type BlessingRequest = {
  id: string;
  name: string;
  en: string;
  es: string;
  time: string;
  prayCount: number;
  energyCount: number;
};

const INITIAL_REQUESTS: BlessingRequest[] = [
  {
    id: "1",
    name: "Sofía M.",
    en: "Sending love to my mom, she's going through a hard health moment. Any positive energy is welcome.",
    es: "Mandando amor para mi mamá, está pasando un momento difícil de salud. Cualquier energía positiva es bienvenida.",
    time: "2h",
    prayCount: 34,
    energyCount: 21,
  },
  {
    id: "2",
    name: "Julián R.",
    en: "Starting a new job on Monday and feeling nervous. Would appreciate some calm and confidence sent my way.",
    es: "Empiezo un trabajo nuevo el lunes y estoy nervioso. Agradecería un poco de calma y confianza.",
    time: "5h",
    prayCount: 18,
    energyCount: 40,
  },
  {
    id: "3",
    name: "Camila T.",
    en: "Grateful for this community. Just asking for continued strength as I heal from a hard breakup.",
    es: "Agradecida por esta comunidad. Solo pido fuerza para seguir sanando de una separación difícil.",
    time: "1d",
    prayCount: 52,
    energyCount: 37,
  },
  {
    id: "4",
    name: "Nicolás F.",
    en: "My abuela is traveling alone tomorrow. Sending her protection and asking for safe travels.",
    es: "Mi abuela viaja sola mañana. Le mando protección y pido un viaje seguro.",
    time: "1d",
    prayCount: 27,
    energyCount: 15,
  },
];

export default function BlessingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { lang } = useLanguage();
  const es = lang === "es-ar";

  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [posted, setPosted] = useState(false);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [reacted, setReacted] = useState<Record<string, "pray" | "energy" | undefined>>({});

  const handlePost = () => {
    if (message.trim().length === 0) return;
    setPosted(true);
  };

  const react = (id: string, kind: "pray" | "energy") => {
    setReacted((prev) => {
      const current = prev[id];
      if (current === kind) return prev;
      return { ...prev, [id]: kind };
    });
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const already = reacted[id];
        if (already === kind) return r;
        const next = { ...r };
        if (kind === "pray") next.prayCount += 1;
        if (kind === "energy") next.energyCount += 1;
        if (already === "pray") next.prayCount -= 1;
        if (already === "energy") next.energyCount -= 1;
        return next;
      }),
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16, borderBottomColor: colors.glassBorder }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={12}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <View style={styles.headerText}>
          <Text style={[styles.headerLabel, { color: "#F59E0B" }]}>
            {es ? "COMUNIDAD" : "COMMUNITY"}
          </Text>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Blessings</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.intro, { color: colors.mutedForeground }]}>
          {es
            ? "Un espacio para pedir bendiciones, amor y buena energía a la comunidad."
            : "A space to ask the community for blessings, love, and good energy."}
        </Text>

        {/* Ask for blessing */}
        <View style={[styles.askCard, { borderColor: "#7C3AED" }]}>
          <Text style={[styles.askTitle, { color: colors.foreground }]}>
            {es ? "Pedí una bendición" : "Ask for a blessing"}
          </Text>

          <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>
            {es ? "¿Por qué querés pedir bendiciones?" : "What would you like to ask blessings for?"}
          </Text>
          <TextInput
            value={reason}
            onChangeText={setReason}
            placeholder={es ? "Ej: salud, familia, un nuevo comienzo..." : "E.g. health, family, a new beginning..."}
            placeholderTextColor={colors.mutedForeground}
            style={[styles.textInputSmall, { backgroundColor: colors.glass, borderColor: colors.glassBorder, color: colors.foreground }]}
          />

          <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>
            {es ? "Escribí tu pedido acá..." : "Write your request here..."}
          </Text>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder={es ? "Compartí tu pedido con la comunidad..." : "Share your request with the community..."}
            placeholderTextColor={colors.mutedForeground}
            multiline
            numberOfLines={4}
            style={[styles.textInput, { backgroundColor: colors.glass, borderColor: colors.glassBorder, color: colors.foreground }]}
          />

          <Pressable
            onPress={handlePost}
            disabled={message.trim().length === 0}
            style={[styles.postBtn, { opacity: message.trim().length === 0 ? 0.5 : 1 }]}
          >
            <Feather name="sun" size={16} color="#fff" />
            <Text style={styles.postBtnText}>
              {es ? "Pedir bendiciones" : "Ask for blessings"}
            </Text>
          </Pressable>

          {posted && (
            <Text style={[styles.postedNote, { color: "#84CC16" }]}>
              {es ? "✓ Tu pedido fue compartido con la comunidad" : "✓ Your request was shared with the community"}
            </Text>
          )}
        </View>

        {/* Community requests */}
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
          {es ? "Pedidos de la comunidad" : "Community requests"}
        </Text>

        {requests.map((r) => {
          const active = reacted[r.id];
          return (
            <View key={r.id} style={[styles.requestCard, { backgroundColor: colors.glass, borderColor: colors.glassBorder }]}>
              <View style={styles.requestHeader}>
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarInitial}>{r.name.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.requestName, { color: colors.foreground }]}>{r.name}</Text>
                  <Text style={[styles.requestTime, { color: colors.mutedForeground }]}>{r.time}</Text>
                </View>
              </View>

              <Text style={[styles.requestText, { color: colors.foreground }]}>
                {es ? r.es : r.en}
              </Text>

              <View style={styles.reactionRow}>
                <Pressable
                  onPress={() => react(r.id, "pray")}
                  style={[
                    styles.reactionBtn,
                    { borderColor: colors.glassBorder },
                    active === "pray" && { backgroundColor: "#7C3AED30", borderColor: "#7C3AED" },
                  ]}
                >
                  <Text style={styles.reactionEmoji}>🙏</Text>
                  <Text style={[styles.reactionText, { color: colors.foreground }]}>
                    {es ? "Enviando bendiciones" : "Sending blessings"} · {r.prayCount}
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => react(r.id, "energy")}
                  style={[
                    styles.reactionBtn,
                    { borderColor: colors.glassBorder },
                    active === "energy" && { backgroundColor: "#F59E0B30", borderColor: "#F59E0B" },
                  ]}
                >
                  <Text style={styles.reactionEmoji}>✨</Text>
                  <Text style={[styles.reactionText, { color: colors.foreground }]}>
                    {es ? "Enviando buena energía" : "Sending good energy"} · {r.energyCount}
                  </Text>
                </Pressable>
              </View>
            </View>
          );
        })}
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
  askCard:           { borderRadius: 20, borderWidth: 1.5, padding: 20, gap: 8 },
  askTitle:          { fontFamily: "Inter_700Bold", fontSize: 18, letterSpacing: -0.2, marginBottom: 4 },
  fieldLabel:        { fontFamily: "Inter_500Medium", fontSize: 13, marginTop: 6 },
  textInputSmall:    { borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, fontFamily: "Inter_400Regular", fontSize: 14 },
  textInput:         { borderRadius: 14, borderWidth: 1, padding: 14, fontFamily: "Inter_400Regular", fontSize: 14, minHeight: 90, textAlignVertical: "top" },
  postBtn:           { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 16, marginTop: 6, backgroundColor: "#7C3AED" },
  postBtnText:       { fontFamily: "Inter_700Bold", fontSize: 15, color: "#fff" },
  postedNote:        { fontFamily: "Inter_600SemiBold", fontSize: 13, textAlign: "center", marginTop: 4 },
  sectionTitle:      { fontFamily: "Inter_700Bold", fontSize: 17, letterSpacing: -0.2, marginTop: 8 },
  requestCard:       { borderRadius: 18, borderWidth: 1, padding: 16, gap: 12 },
  requestHeader:     { flexDirection: "row", alignItems: "center", gap: 10 },
  avatarCircle:      { width: 38, height: 38, borderRadius: 19, backgroundColor: "#7C3AED", alignItems: "center", justifyContent: "center" },
  avatarInitial:     { fontFamily: "Inter_700Bold", fontSize: 15, color: "#fff" },
  requestName:       { fontFamily: "Inter_600SemiBold", fontSize: 14 },
  requestTime:       { fontFamily: "Inter_400Regular", fontSize: 12 },
  requestText:       { fontFamily: "Inter_400Regular", fontSize: 14.5, lineHeight: 21 },
  reactionRow:       { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  reactionBtn:       { flexDirection: "row", alignItems: "center", gap: 6, borderWidth: 1, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 },
  reactionEmoji:     { fontSize: 15 },
  reactionText:      { fontFamily: "Inter_500Medium", fontSize: 12 },
});
