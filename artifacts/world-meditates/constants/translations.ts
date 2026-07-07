/**
 * Bilingual translation strings for The World Meditates.
 * Languages: English (en) · Español Argentino (es-ar)
 *
 * Argentine Spanish uses voseo (vos/sentís/elegí/respirá…).
 * No tú, no sientes, no elige, no Spain Spanish.
 */

export type Lang = "en" | "es-ar";

export type TranslationKey =
  // ── Tabs ──────────────────────────────────────────────────
  | "tab_home" | "tab_meditate" | "tab_world" | "tab_community" | "tab_profile"

  // ── Cover screen ──────────────────────────────────────────
  | "cover_tagline"
  | "cover_inspiration"
  | "cover_enter_en"
  | "cover_enter_es"

  // ── Home ──────────────────────────────────────────────────
  | "home_headline"
  | "home_breathing_label"
  | "card_angels_title" | "card_angels_sub"
  | "card_sos_title"    | "card_sos_sub"
  | "card_world_title"  | "card_world_sub"
  | "card_connect_title"| "card_connect_sub"
  | "home_howfeeling"   | "home_howfeeling_sub"
  | "home_today_rec"    | "home_today_rec_sub"

  // ── Meditate ──────────────────────────────────────────────
  | "med_title" | "med_sub"
  | "med_for_feeling"
  | "med_sos_title" | "med_sos_sub"

  // ── World ──────────────────────────────────────────────────
  | "world_title" | "world_sub"
  | "world_breathing_now"
  | "world_join_btn"
  | "world_breaths_today" | "world_countries"
  | "world_live_title" | "world_live_sub"
  | "world_breathing"
  | "world_reach_title" | "world_reach_sub"
  | "world_sos_title" | "world_sos_sub"
  | "world_angels_title" | "world_angels_sub"
  | "world_open_btn"

  // ── Community ─────────────────────────────────────────────
  | "comm_title" | "comm_sub"
  | "comm_tab_circles" | "comm_tab_yogis" | "comm_tab_match"
  | "comm_circles_title" | "comm_circles_sub"
  | "comm_yogis_title"   | "comm_yogis_sub"
  | "comm_match_title"   | "comm_match_sub"

  // ── Profile ───────────────────────────────────────────────
  | "prof_quick_access"
  | "prof_sos" | "prof_angels"
  | "prof_notifications" | "prof_privacy" | "prof_support"
  | "prof_streak" | "prof_minutes" | "prof_circles"
  | "prof_footer"
  | "prof_language"
  | "prof_language_section"

  // ── SOS Calm ──────────────────────────────────────────────
  | "sos_title" | "sos_headline" | "sos_lead"
  | "sos_breathe_hint"
  | "sos_breathe_cta" | "sos_breathe_active" | "sos_breathe_again"
  | "sos_phase_inhale" | "sos_phase_hold" | "sos_phase_exhale"
  | "sos_well_done" | "sos_follow_light" | "sos_not_alone"
  | "sos_ground_title" | "sos_ground_sub"
  | "sos_ground_see" | "sos_ground_touch" | "sos_ground_hear"
  | "sos_ground_smell" | "sos_ground_taste"
  | "sos_offline_title" | "sos_offline_sub" | "sos_offline_play"
  | "sos_message" | "sos_disclaimer"

  // ── Angels in Action ──────────────────────────────────────
  | "angels_title" | "angels_sub"
  | "angels_report_btn"
  | "angels_view_btn" | "angels_viewing_btn"
  | "angels_safety"
  | "angels_nearby_title"
  | "angels_proto_note"

  // ── Report Help ───────────────────────────────────────────
  | "report_title"
  | "report_photo" | "report_photo_hint"
  | "report_location_title" | "report_location_mock"
  | "report_location_change"
  | "report_category_label"
  | "report_desc_label" | "report_desc_placeholder"
  | "report_safety"
  | "report_publish" | "report_helper"
  | "report_success_title" | "report_success_sub" | "report_done"

  // ── Emotions ──────────────────────────────────────────────
  | "emotion_anxious"   | "emotion_stressed"  | "emotion_sad"
  | "emotion_angry"     | "emotion_fearful"   | "emotion_exhausted"
  | "emotion_lonely"    | "emotion_confused"  | "emotion_grateful"
  | "emotion_love"      | "emotion_hopeful"   | "emotion_peaceful"
  | "emotion_joyful";

type Translations = Record<TranslationKey, string>;

export const translations: Record<Lang, Translations> = {
  en: {
    // Tabs
    tab_home:      "Home",
    tab_meditate:  "Meditate",
    tab_world:     "World",
    tab_community: "Community",
    tab_profile:   "Profile",

    // Cover
    cover_tagline:     "Millions breathing as 1",
    cover_inspiration: "This app was built and inspired by the wisdom and teachings of Gurudev Sri Sri Ravi Shankar.",
    cover_enter_en:    "English",
    cover_enter_es:    "Español",

    // Home
    home_headline:        "How are you feeling\nright now?",
    home_breathing_label: "people breathing with you right now",
    card_angels_title:    "Angels in Action",
    card_angels_sub:      "Help someone in need be seen and supported.",
    card_sos_title:       "SOS Calm",
    card_sos_sub:         "Immediate emotional support when you feel overwhelmed.",
    card_world_title:     "Breathe with the World",
    card_world_sub:       "Join global meditations and feel millions breathing together.",
    card_connect_title:   "Connect with people who vibrate like you",
    card_connect_sub:     "Meet yogis, meditators, and conscious people near you or anywhere in the world.",
    home_howfeeling:      "How are you feeling?",
    home_howfeeling_sub:  "A quick check-in helps us guide you gently.",
    home_today_rec:       "Today's Recommendation",
    home_today_rec_sub:   "Chosen for this moment.",

    // Meditate
    med_title:       "Meditate by Emotion",
    med_sub:         "Choose how you feel and receive the right meditation.",
    med_for_feeling: "For this feeling",
    med_sos_title:   "Mind feels too loud?",
    med_sos_sub:     "Take one breath. You are not alone. Go to SOS Calm.",

    // World
    world_title:          "Breathe with the World",
    world_sub:            "Join global meditations and feel millions breathing together.",
    world_breathing_now:  "breathing right now",
    world_join_btn:       "Join Global Meditation",
    world_breaths_today:  "breaths shared today",
    world_countries:      "countries active",
    world_live_title:     "Live Around the World",
    world_live_sub:       "A glimpse of the global breath, right now.",
    world_breathing:      "breathing",
    world_reach_title:    "Two Ways to Reach Out",
    world_reach_sub:      "Support flows in both directions.",
    world_sos_title:      "SOS Calm",
    world_sos_sub:        "Immediate emotional support when you feel overwhelmed.",
    world_angels_title:   "Angels in Action",
    world_angels_sub:     "When you cannot help directly, you can help someone be seen.",
    world_open_btn:       "Open",

    // Community
    comm_title:         "Community",
    comm_sub:           "A global wellness family — conscious people, connected.",
    comm_tab_circles:   "Circles",
    comm_tab_yogis:     "Yogis & Meditators",
    comm_tab_match:     "Conscious Match",
    comm_circles_title: "Wellness Circles",
    comm_circles_sub:   "Groups built around what moves you.",
    comm_yogis_title:   "Yogis & Meditators",
    comm_yogis_sub:     "Discover practitioners near and far.",
    comm_match_title:   "Conscious Match",
    comm_match_sub:     "Meet people who are breathing in the same direction.",

    // Profile
    prof_quick_access:    "Quick Access",
    prof_sos:             "SOS Calm",
    prof_angels:          "Angels in Action",
    prof_notifications:   "Notifications",
    prof_privacy:         "Privacy & Safety",
    prof_support:         "Support",
    prof_streak:          "Day Streak",
    prof_minutes:         "Minutes",
    prof_circles:         "Circles",
    prof_footer:          "The World Meditates — a sanctuary, a movement, a community. This is a visual prototype.",
    prof_language:        "Language",
    prof_language_section:"App Language",

    // SOS Calm
    sos_title:         "SOS CALM",
    sos_headline:      "Immediate emotional support\nwhen you feel overwhelmed",
    sos_lead:          "When your mind feels too loud, start here.",
    sos_breathe_hint:  "A 60-second guided breathing visual",
    sos_breathe_cta:   "Breathe with me",
    sos_breathe_active:"Breathing with you...",
    sos_breathe_again: "Breathe Again",
    sos_phase_inhale:  "Inhale",
    sos_phase_hold:    "Hold",
    sos_phase_exhale:  "Exhale",
    sos_well_done:     "Well done",
    sos_follow_light:  "Follow the light.",
    sos_not_alone:     "Take one breath. You are not alone.",
    sos_ground_title:  "Grounding Exercise",
    sos_ground_sub:    "The 5-4-3-2-1 technique brings you back to the present.",
    sos_ground_see:    "things you can see",
    sos_ground_touch:  "things you can touch",
    sos_ground_hear:   "things you can hear",
    sos_ground_smell:  "things you can smell",
    sos_ground_taste:  "thing you can taste",
    sos_offline_title: "Offline Emergency Meditation",
    sos_offline_sub:   "A short, saved meditation you can play with no connection.",
    sos_offline_play:  "Play Offline Meditation",
    sos_message:       "This space helps you calm your nervous system and return to the present moment.",
    sos_disclaimer:    "This space offers gentle, immediate support and is not a replacement for emergency services, medical care, or professional mental health support. If you are in danger, please contact your local emergency services.",

    // Angels in Action
    angels_title:       "Angels in Action",
    angels_sub:         "When you cannot help directly, you can help someone be seen.",
    angels_report_btn:  "Report someone who needs help",
    angels_view_btn:    "View nearby help requests",
    angels_viewing_btn: "Viewing nearby requests",
    angels_safety:      "Only help if it is safe. If there is immediate danger, contact local emergency services.",
    angels_nearby_title:"Nearby Help Requests",
    angels_proto_note:  "This is a visual prototype of the Angels in Action network — a humanitarian layer built on service and compassion.",

    // Report Help
    report_title:            "Report someone who needs help",
    report_photo:            "Tap to add a photo",
    report_photo_hint:       "Prototype placeholder — no upload",
    report_location_title:   "Detected location",
    report_location_mock:    "Mock location · 5th Ave & Elm St",
    report_location_change:  "Change",
    report_category_label:   "What kind of help is needed?",
    report_desc_label:       "Describe the situation",
    report_desc_placeholder: "Share what you observed, gently and respectfully...",
    report_safety:           "Only report if it is safe to do so. If there is immediate danger, contact local emergency services instead of using this app.",
    report_publish:          "Publish Report",
    report_helper:           "Select a category and add a short description to publish.",
    report_success_title:    "Thank you for caring",
    report_success_sub:      "Your report would now be visible to nearby Angels. This is a prototype — nothing was actually sent.",
    report_done:             "Done",

    // Emotions
    emotion_anxious:   "Anxious",
    emotion_stressed:  "Stressed",
    emotion_sad:       "Sad",
    emotion_angry:     "Angry",
    emotion_fearful:   "Fearful",
    emotion_exhausted: "Exhausted",
    emotion_lonely:    "Lonely",
    emotion_confused:  "Confused",
    emotion_grateful:  "Grateful",
    emotion_love:      "Love",
    emotion_hopeful:   "Hopeful",
    emotion_peaceful:  "Peaceful",
    emotion_joyful:    "Joyful",
  },

  "es-ar": {
    // Tabs
    tab_home:      "Inicio",
    tab_meditate:  "Meditar",
    tab_world:     "Mundo",
    tab_community: "Comunidad",
    tab_profile:   "Perfil",

    // Cover
    cover_tagline:     "Millones respirando como 1",
    cover_inspiration: "Esta app fue construida e inspirada en la sabiduría y las enseñanzas de Gurudev Sri Sri Ravi Shankar.",
    cover_enter_en:    "English",
    cover_enter_es:    "Español",

    // Home
    home_headline:        "¿Cómo te sentís\nen este momento?",
    home_breathing_label: "personas respirando con vos ahora",
    card_angels_title:    "Ángeles en Acción",
    card_angels_sub:      "Ayudá a que alguien que necesita apoyo pueda ser visto.",
    card_sos_title:       "SOS Calma",
    card_sos_sub:         "Apoyo emocional inmediato cuando te sentís sobrepasado.",
    card_world_title:     "Respirá con el mundo",
    card_world_sub:       "Sumate a meditaciones globales y sentí millones respirando juntos.",
    card_connect_title:   "Conectá con gente que vibre como vos",
    card_connect_sub:     "Conocé yoguis, meditadores y personas conscientes cerca tuyo o en cualquier parte del mundo.",
    home_howfeeling:      "¿Cómo te sentís?",
    home_howfeeling_sub:  "Un chequeo rápido nos ayuda a guiarte con cuidado.",
    home_today_rec:       "Recomendación de hoy",
    home_today_rec_sub:   "Elegida para este momento.",

    // Meditate
    med_title:       "Meditá por emoción",
    med_sub:         "Elegí cómo te sentís y recibí la meditación adecuada.",
    med_for_feeling: "Para este sentir",
    med_sos_title:   "¿La mente se siente muy ruidosa?",
    med_sos_sub:     "Tomá un respiro. No estás solo. Ir a SOS Calma.",

    // World
    world_title:          "Respirá con el mundo",
    world_sub:            "Unite a las meditaciones globales y sentí millones respirando juntos.",
    world_breathing_now:  "respirando ahora mismo",
    world_join_btn:       "Unirme a la meditación global",
    world_breaths_today:  "respiraciones compartidas hoy",
    world_countries:      "países activos",
    world_live_title:     "En vivo alrededor del mundo",
    world_live_sub:       "Un vistazo al respiro global, ahora mismo.",
    world_breathing:      "respirando",
    world_reach_title:    "Dos formas de contactar",
    world_reach_sub:      "El apoyo fluye en ambas direcciones.",
    world_sos_title:      "SOS Calma",
    world_sos_sub:        "Apoyo emocional inmediato cuando te sentís sobrepasado.",
    world_angels_title:   "Ángeles en Acción",
    world_angels_sub:     "Cuando no podés ayudar directamente, podés ayudar a que alguien sea visto.",
    world_open_btn:       "Abrir",

    // Community
    comm_title:         "Comunidad",
    comm_sub:           "Una familia wellness global — personas conscientes, conectadas.",
    comm_tab_circles:   "Círculos",
    comm_tab_yogis:     "Yoguis",
    comm_tab_match:     "Conexión Consciente",
    comm_circles_title: "Círculos Wellness",
    comm_circles_sub:   "Grupos construidos alrededor de lo que te moviliza.",
    comm_yogis_title:   "Yoguis y Meditadores",
    comm_yogis_sub:     "Descubrí practicantes cerca y lejos.",
    comm_match_title:   "Conexión Consciente",
    comm_match_sub:     "Conocé personas que respiran en la misma dirección.",

    // Profile
    prof_quick_access:    "Acceso Rápido",
    prof_sos:             "SOS Calma",
    prof_angels:          "Ángeles en Acción",
    prof_notifications:   "Notificaciones",
    prof_privacy:         "Privacidad y Seguridad",
    prof_support:         "Soporte",
    prof_streak:          "Racha de días",
    prof_minutes:         "Minutos",
    prof_circles:         "Círculos",
    prof_footer:          "The World Meditates — un santuario, un movimiento, una comunidad. Este es un prototipo visual.",
    prof_language:        "Idioma",
    prof_language_section:"Idioma de la app",

    // SOS Calm
    sos_title:         "SOS CALMA",
    sos_headline:      "Apoyo emocional inmediato\ncuando te sentís sobrepasado",
    sos_lead:          "Cuando la mente se siente muy ruidosa, empezá acá.",
    sos_breathe_hint:  "Un respiro guiado de 60 segundos",
    sos_breathe_cta:   "Respirá conmigo",
    sos_breathe_active:"Respirando con vos...",
    sos_breathe_again: "Respirá de nuevo",
    sos_phase_inhale:  "Inhalá",
    sos_phase_hold:    "Sostené",
    sos_phase_exhale:  "Exhalá",
    sos_well_done:     "Muy bien",
    sos_follow_light:  "Seguí la luz.",
    sos_not_alone:     "Tomá un respiro. No estás solo.",
    sos_ground_title:  "Ejercicio de anclaje",
    sos_ground_sub:    "La técnica 5-4-3-2-1 te trae de vuelta al presente.",
    sos_ground_see:    "cosas que podés ver",
    sos_ground_touch:  "cosas que podés tocar",
    sos_ground_hear:   "cosas que podés escuchar",
    sos_ground_smell:  "cosas que podés oler",
    sos_ground_taste:  "cosa que podés saborear",
    sos_offline_title: "Meditación de emergencia sin internet",
    sos_offline_sub:   "Una meditación corta y guardada para reproducir sin conexión.",
    sos_offline_play:  "Reproducir meditación sin conexión",
    sos_message:       "Este espacio te ayuda a calmar el sistema nervioso y volver al momento presente.",
    sos_disclaimer:    "Este espacio ofrece apoyo inmediato y gentil, y no reemplaza a los servicios de emergencia, atención médica o soporte profesional de salud mental. Si estás en peligro, contactá los servicios de emergencia locales.",

    // Angels in Action
    angels_title:       "Ángeles en Acción",
    angels_sub:         "Cuando no podés ayudar directamente, podés ayudar a que alguien sea visto.",
    angels_report_btn:  "Reportar a alguien que necesita ayuda",
    angels_view_btn:    "Ver pedidos de ayuda cercanos",
    angels_viewing_btn: "Viendo pedidos cercanos",
    angels_safety:      "Ayudá solo si es seguro. Si hay peligro inmediato, contactá los servicios de emergencia locales.",
    angels_nearby_title:"Pedidos de ayuda cercanos",
    angels_proto_note:  "Este es un prototipo visual de la red Ángeles en Acción — una capa humanitaria construida sobre el servicio y la compasión.",

    // Report Help
    report_title:            "Reportar a alguien que necesita ayuda",
    report_photo:            "Tocá para agregar una foto",
    report_photo_hint:       "Prototipo — sin subida real",
    report_location_title:   "Ubicación detectada",
    report_location_mock:    "Ubicación simulada · 5th Ave & Elm St",
    report_location_change:  "Cambiar",
    report_category_label:   "¿Qué tipo de ayuda se necesita?",
    report_desc_label:       "Describí la situación",
    report_desc_placeholder: "Contá lo que observaste, con cuidado y respeto...",
    report_safety:           "Reportá solo si es seguro hacerlo. Si hay peligro inmediato, contactá los servicios de emergencia en lugar de usar esta app.",
    report_publish:          "Publicar reporte",
    report_helper:           "Seleccioná una categoría y agregá una descripción breve para publicar.",
    report_success_title:    "Gracias por preocuparte",
    report_success_sub:      "Tu reporte ahora sería visible para los Ángeles cercanos. Este es un prototipo — no se envió nada.",
    report_done:             "Listo",

    // Emotions
    emotion_anxious:   "Ansioso/a",
    emotion_stressed:  "Estresado/a",
    emotion_sad:       "Triste",
    emotion_angry:     "Enojado/a",
    emotion_fearful:   "Con miedo",
    emotion_exhausted: "Agotado/a",
    emotion_lonely:    "Solo/a",
    emotion_confused:  "Confundido/a",
    emotion_grateful:  "Agradecido/a",
    emotion_love:      "Amor",
    emotion_hopeful:   "Con esperanza",
    emotion_peaceful:  "En paz",
    emotion_joyful:    "Alegre",
  },
};
