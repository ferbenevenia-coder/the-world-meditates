import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { EmotionAvatar } from "@/components/EmotionAvatar";
import { useLanguage } from "@/context/LanguageContext";
import { emotions } from "@/constants/mockData";
import type { TranslationKey } from "@/constants/translations";

const AVATAR_SIZE = 54;

// Supportive phrase shown when an emotion is selected
const PHRASES: Record<string, { en: string; es: string }> = {
  anxious:   { en: "It's okay. Your breath is here with you.",          es: "Está bien. Tu respiración está acá con vos." },
  stressed:  { en: "Let's release the pressure together.",              es: "Soltemos la presión juntos." },
  sad:       { en: "Hold space for what you feel. It's allowed.",       es: "Dale espacio a lo que sentís. Está permitido." },
  angry:     { en: "Your fire is valid. Let's channel it with care.",   es: "Tu fuego es válido. Canalizalo con cuidado." },
  fearful:   { en: "You are safe right now, in this moment.",           es: "Estás a salvo en este momento." },
  exhausted: { en: "Rest is sacred. You have permission to stop.",      es: "El descanso es sagrado. Tenés permiso de parar." },
  lonely:    { en: "You are seen. You are not alone.",                  es: "Sos visto/a. No estás solo/a." },
  confused:  { en: "Clarity will come. Let's breathe first.",           es: "La claridad llega. Primero respirá." },
  grateful:  { en: "Gratitude opens every door.",                       es: "La gratitud abre todas las puertas." },
  love:      { en: "Love is your natural state.",                       es: "El amor es tu estado natural." },
  hopeful:   { en: "Something beautiful is already on its way.",        es: "Algo hermoso ya está en camino." },
  peaceful:  { en: "Peace is always available to you.",                 es: "La paz siempre está disponible para vos." },
  joyful:    { en: "Your joy is a gift to the world.",                  es: "Tu alegría es un regalo al mundo." },
  bored:     { en: "You need something to gently wake your energy.",    es: "Necesitás algo que despierte tu energía." },
  anguish:   { en: "Breathe slowly. You don't have to solve it all now.", es: "Respirá despacio. No tenés que resolver todo ahora." },
};

// Build 2-per-column grid for horizontal scroll
const COLUMNS: (typeof emotions[number])[][] = [];
for (let i = 0; i < emotions.length; i += 2) {
  COLUMNS.push(emotions.slice(i, i + 2));
}

type AvatarItemProps = {
  emotionId: string;
  selected: boolean;
  onSelect: (id: string) => void;
};

function AvatarItem({ emotionId, selected, onSelect }: AvatarItemProps) {
  const { t } = useLanguage();
  const labelKey = `emotion_${emotionId}` as TranslationKey;

  return (
    <Pressable
      onPress={() => onSelect(selected ? "" : emotionId)}
      style={({ pressed }) => [
        styles.item,
        { opacity: pressed ? 0.85 : 1 },
        // Lift selected avatar above its neighbours
        selected && { zIndex: 10 },
      ]}
      hitSlop={4}
    >
      <EmotionAvatar emotionId={emotionId} size={AVATAR_SIZE} selected={selected} />
      <Text
        style={[
          styles.label,
          selected && styles.labelSelected,
        ]}
        numberOfLines={2}
      >
        {t(labelKey)}
      </Text>
    </Pressable>
  );
}

export function EmotionCluster() {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>("");

  const handleSelect = (id: string) => setSelectedId(id);

  const phrase = selectedId ? PHRASES[selectedId] : null;
  const es = lang === "es-ar";

  return (
    <View style={styles.wrapper}>
      {/* Horizontal scrolling 2-row grid */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
      >
        {COLUMNS.map((col, colIdx) => (
          <View key={colIdx} style={styles.column}>
            {col.map((e) => (
              <AvatarItem
                key={e.id}
                emotionId={e.id}
                selected={selectedId === e.id}
                onSelect={handleSelect}
              />
            ))}
          </View>
        ))}
      </ScrollView>

      {/* Supportive phrase — appears when an emotion is tapped */}
      <View style={styles.phraseArea}>
        {phrase ? (
          <Text style={styles.phrase}>
            {es ? phrase.es : phrase.en}
          </Text>
        ) : (
          <Text style={styles.phraseHint}>
            {es ? "Tocá cómo te sentís" : "Tap how you feel"}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 14,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 10,
    // Extra vertical padding so the pop-out avatars don't clip
    paddingVertical: 20,
  },
  column: {
    flexDirection: "column",
    gap: 10,
    alignItems: "center",
  },
  item: {
    alignItems: "center",
    gap: 5,
    width: 80,
  },
  label: {
    fontFamily: "Inter_500Medium",
    fontSize: 10.5,
    textAlign: "center",
    color: "rgba(247,241,227,0.65)",
    letterSpacing: 0.1,
    lineHeight: 13,
  },
  labelSelected: {
    color: "rgba(247,241,227,1)",
    fontFamily: "Inter_700Bold",
    fontSize: 11,
  },
  phraseArea: {
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  phrase: {
    fontFamily: "Inter_400Regular",
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: "center",
    color: "rgba(247,241,227,0.82)",
    fontStyle: "italic",
  },
  phraseHint: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    textAlign: "center",
    color: "rgba(247,241,227,0.35)",
    letterSpacing: 0.3,
  },
});
