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

// Larger avatar — character fills 80% of the bubble
const AVATAR_SIZE = 66;

// Supportive phrase shown when an emotion is touched/selected
const PHRASES: Record<string, { en: string; es: string }> = {
  anxious:   { en: "It's okay. Your breath is here with you.",            es: "Está bien. Tu respiración está acá con vos." },
  stressed:  { en: "Let's release the pressure together.",                es: "Soltemos la presión juntos." },
  sad:       { en: "Hold space for what you feel. It's allowed.",         es: "Dale espacio a lo que sentís. Está permitido." },
  angry:     { en: "Your fire is valid. Let's channel it with care.",     es: "Tu fuego es válido. Canalizalo con cuidado." },
  fearful:   { en: "You are safe right now, in this moment.",             es: "Estás a salvo en este momento." },
  exhausted: { en: "Rest is sacred. You have permission to stop.",        es: "El descanso es sagrado. Tenés permiso de parar." },
  lonely:    { en: "You are seen. You are not alone.",                    es: "Sos visto/a. No estás solo/a." },
  confused:  { en: "Clarity will come. Let's breathe first.",             es: "La claridad llega. Primero respirá." },
  grateful:  { en: "Gratitude opens every door.",                         es: "La gratitud abre todas las puertas." },
  love:      { en: "Love is your natural state.",                         es: "El amor es tu estado natural." },
  hopeful:   { en: "Something beautiful is already on its way.",          es: "Algo hermoso ya está en camino." },
  peaceful:  { en: "Peace is always available to you.",                   es: "La paz siempre está disponible para vos." },
  joyful:    { en: "Your joy is a gift to the world.",                    es: "Tu alegría es un regalo al mundo." },
  bored:     { en: "You need something to gently wake your energy.",      es: "Necesitás algo que despierte tu energía." },
  anguish:   { en: "Breathe slowly. You don't have to solve it all now.", es: "Respirá despacio. No tenés que resolver todo ahora." },
};

// Build 2-per-column grid for horizontal scroll (8 columns for 15 emotions)
const COLUMNS: (typeof emotions[number])[][] = [];
for (let i = 0; i < emotions.length; i += 2) {
  COLUMNS.push(emotions.slice(i, i + 2));
}

type AvatarItemProps = {
  emotionId: string;
  active: boolean;
  onPressIn: () => void;
  onHoverIn: () => void;
  onHoverOut: () => void;
};

function AvatarItem({ emotionId, active, onPressIn, onHoverIn, onHoverOut }: AvatarItemProps) {
  const { t } = useLanguage();
  const labelKey = `emotion_${emotionId}` as TranslationKey;

  return (
    <Pressable
      onPressIn={onPressIn}
      // onHoverIn/onHoverOut fire as a finger slides across on web touch
      onHoverIn={onHoverIn}
      onHoverOut={onHoverOut}
      style={[
        styles.item,
        // Lift selected avatar above neighbours so pop-out doesn't clip
        active && { zIndex: 10 },
      ]}
      hitSlop={6}
    >
      <EmotionAvatar emotionId={emotionId} size={AVATAR_SIZE} selected={active} />
      <Text
        style={[styles.label, active && styles.labelActive]}
        numberOfLines={2}
      >
        {t(labelKey)}
      </Text>
    </Pressable>
  );
}

export function EmotionCluster() {
  const { lang } = useLanguage();

  // Persistent tap selection (stays after finger lifts)
  const [selectedId, setSelectedId] = useState<string>("");
  // Transient hover/swipe selection (while finger is over the element)
  const [hoveredId, setHoveredId] = useState<string>("");

  const handlePressIn = (id: string) => {
    setSelectedId(prev => (prev === id ? "" : id));
  };

  const isActive = (id: string) => id === selectedId || id === hoveredId;

  // Phrase: prefer hovered (instant swipe feedback) over selected
  const activeId = hoveredId || selectedId;
  const phrase   = activeId ? PHRASES[activeId] : null;
  const es       = lang === "es-ar";

  return (
    <View style={styles.wrapper}>
      {/* Horizontal scrolling 2-row grid
          Extra paddingVertical lets pop-out avatars overflow cleanly */}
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
                active={isActive(e.id)}
                onPressIn={() => handlePressIn(e.id)}
                onHoverIn={() => setHoveredId(e.id)}
                onHoverOut={() => setHoveredId(id => id === e.id ? "" : id)}
              />
            ))}
          </View>
        ))}
      </ScrollView>

      {/* Supportive phrase — appears on touch / slide */}
      <View style={styles.phraseArea}>
        {phrase ? (
          <Text style={styles.phrase}>
            {es ? phrase.es : phrase.en}
          </Text>
        ) : (
          <Text style={styles.phraseHint}>
            {es ? "Tocá cómo te sentís hoy" : "Touch how you feel today"}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 10,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 12,
    // Generous vertical padding so pop-out avatars don't clip
    paddingVertical: 24,
  },
  column: {
    flexDirection: "column",
    gap: 14,
    alignItems: "center",
  },
  item: {
    alignItems: "center",
    gap: 6,
    width: 90,
  },
  label: {
    fontFamily: "Inter_500Medium",
    fontSize: 10.5,
    textAlign: "center",
    color: "rgba(247,241,227,0.62)",
    letterSpacing: 0.1,
    lineHeight: 14,
  },
  labelActive: {
    color: "rgba(247,241,227,1)",
    fontFamily: "Inter_700Bold",
    fontSize: 11.5,
  },
  phraseArea: {
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  phrase: {
    fontFamily: "Inter_400Regular",
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: "center",
    color: "rgba(247,241,227,0.85)",
    fontStyle: "italic",
  },
  phraseHint: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
    textAlign: "center",
    color: "rgba(247,241,227,0.32)",
    letterSpacing: 0.35,
  },
});
