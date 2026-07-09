/**
 * Sample/mock data for The World Meditates prototype.
 * This is a visual prototype only — no backend persistence.
 */

export type Emotion = {
  id: string;
  label: string;
  color: string;
};

export const emotions: Emotion[] = [
  { id: "anxious",   label: "Anxious",   color: "#6EE7F9" },
  { id: "stressed",  label: "Stressed",  color: "#FFB84D" },
  { id: "sad",       label: "Sad",       color: "#6FA8FF" },
  { id: "angry",     label: "Angry",     color: "#FF5C5C" },
  { id: "fearful",   label: "Fearful",   color: "#9B7CFF" },
  { id: "exhausted", label: "Exhausted", color: "#B8A8E0" },
  { id: "lonely",    label: "Lonely",    color: "#5D8CFF" },
  { id: "confused",  label: "Confused",  color: "#C084FC" },
  { id: "grateful",  label: "Grateful",  color: "#FFD166" },
  { id: "love",      label: "Love",      color: "#FF7AB6" },
  { id: "hopeful",   label: "Hopeful",   color: "#FFB703" },
  { id: "peaceful",  label: "Peaceful",  color: "#64D6A2" },
  { id: "joyful",    label: "Joyful",    color: "#FFE45E" },
  { id: "bored",     label: "Bored",     color: "#B5CC49" },
  { id: "anguish",   label: "Anguish",   color: "#8B2FC9" },
];

export type Meditation = {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  emotionId: string;
  narrator: string;
};

export const meditations: Meditation[] = [
  { id: "m1",  title: "Settling the Storm",    subtitle: "Calm an anxious mind",         duration: "8 min",  emotionId: "anxious",   narrator: "Maya Solene" },
  { id: "m2",  title: "Return to Center",      subtitle: "Release stress gently",        duration: "12 min", emotionId: "stressed",  narrator: "Kavi Rhodes" },
  { id: "m3",  title: "Soft Landing",          subtitle: "Hold space for sadness",       duration: "10 min", emotionId: "sad",       narrator: "Maya Solene" },
  { id: "m4",  title: "The Inner Fire",        subtitle: "Channel anger into clarity",   duration: "9 min",  emotionId: "angry",     narrator: "Kavi Rhodes" },
  { id: "m5",  title: "Safe Harbor",           subtitle: "Find courage inside fear",     duration: "7 min",  emotionId: "fearful",   narrator: "Amara Nsah" },
  { id: "m6",  title: "Rest Now",              subtitle: "Drift into deep rest",         duration: "15 min", emotionId: "exhausted", narrator: "Kavi Rhodes" },
  { id: "m7",  title: "You Are Held",          subtitle: "Ease loneliness",              duration: "9 min",  emotionId: "lonely",    narrator: "Maya Solene" },
  { id: "m8",  title: "The Quiet Mind",        subtitle: "Find clarity in confusion",    duration: "11 min", emotionId: "confused",  narrator: "Amara Nsah" },
  { id: "m9",  title: "Open Heart",            subtitle: "Deepen gratitude",             duration: "6 min",  emotionId: "grateful",  narrator: "Amara Nsah" },
  { id: "m10", title: "Tender Presence",       subtitle: "Rest in the heart of love",   duration: "8 min",  emotionId: "love",      narrator: "Maya Solene" },
  { id: "m11", title: "First Light",           subtitle: "Rise into hope",               duration: "7 min",  emotionId: "hopeful",   narrator: "Amara Nsah" },
  { id: "m12", title: "Still Water",           subtitle: "Rest in peace",                duration: "11 min", emotionId: "peaceful",  narrator: "Kavi Rhodes" },
  { id: "m13", title: "Pure Aliveness",        subtitle: "Celebrate joy",                duration: "5 min",  emotionId: "joyful",    narrator: "Amara Nsah" },
];

export const dailyRecommendation = meditations[0];

export type WellnessCircle = {
  id: string;
  name: string;
  description: string;
  members: number;
  nextActivity: string;
  icon: string;
};

export const wellnessCircles: WellnessCircle[] = [
  { id: "c1",  name: "Meditation",             description: "Daily sits, silent retreats, and stillness practice.",               members: 18420, nextActivity: "Sunrise sit — tomorrow, 6:00 AM",    icon: "sun" },
  { id: "c2",  name: "Yoga",                   description: "Asana, alignment, and mindful movement for every body.",             members: 12980, nextActivity: "Slow flow — Thu, 7:00 PM",           icon: "wind" },
  { id: "c3",  name: "Breathwork",             description: "Conscious breathing to release and regulate.",                       members: 7640,  nextActivity: "Group breath journey — Sat, 9:00 AM",  icon: "activity" },
  { id: "c4",  name: "Ayurveda",               description: "Ancient wisdom for balanced, seasonal living.",                      members: 5210,  nextActivity: "Dosha workshop — Mon, 5:00 PM",        icon: "feather" },
  { id: "c5",  name: "Spiritual Growth",       description: "Study, reflection, and awakening together.",                         members: 9870,  nextActivity: "Full moon circle — Fri, 8:00 PM",      icon: "star" },
  { id: "c6",  name: "Conscious Dating",       description: "Values-first connection for spiritual seekers.",                     members: 4310,  nextActivity: "Virtual mixer — Wed, 7:30 PM",         icon: "heart" },
  { id: "c7",  name: "Healthy Lifestyle",      description: "Nourishment, movement, and mindful habits.",                         members: 8890,  nextActivity: "Nutrition talk — Tue, 6:00 PM",        icon: "activity" },
  { id: "c8",  name: "Plant-Based Living",     description: "Compassionate eating for people and planet.",                        members: 6150,  nextActivity: "Recipe swap — Sun, 4:00 PM",           icon: "sunrise" },
  { id: "c9",  name: "Service & Volunteering", description: "Turning compassion into real-world action.",                         members: 3980,  nextActivity: "Community clean-up — Sat, 10:00 AM",   icon: "heart" },
  { id: "c10", name: "Global Peace Events",    description: "Collective meditations for world peace.",                            members: 21030, nextActivity: "World Peace Sit — Sun, 12:00 PM UTC",   icon: "globe" },
];

export type Yogi = {
  id: string;
  name: string;
  location: string;
  interests: string[];
  style: string;
  intention: string;
  avatarColor: string;
};

export const yogis: Yogi[] = [
  { id: "y1", name: "Amara N.",  location: "Lisbon, Portugal",        interests: ["Yoga", "Breathwork"],          style: "Vinyasa & Pranayama",    intention: "Seeking a quiet mind and a steady practice.",   avatarColor: "#64D6A2" },
  { id: "y2", name: "Devan R.",  location: "Rishikesh, India",        interests: ["Meditation", "Ayurveda"],       style: "Vipassana",              intention: "Sharing stillness with fellow travelers.",       avatarColor: "#FFD166" },
  { id: "y3", name: "Mira S.",   location: "Ubud, Bali",              interests: ["Yoga", "Sound Healing"],        style: "Yin & Restorative",      intention: "Healing gently, one breath at a time.",          avatarColor: "#FFB703" },
  { id: "y4", name: "Kofi A.",   location: "Cape Town, South Africa", interests: ["Breathwork", "Service"],        style: "Holotropic Breathwork",  intention: "Breathing to release and reconnect.",            avatarColor: "#6FA8FF" },
  { id: "y5", name: "Lena W.",   location: "Berlin, Germany",         interests: ["Meditation", "Spiritual Growth"], style: "Zen Sitting",          intention: "Simplicity, silence, presence.",                 avatarColor: "#9B7CFF" },
  { id: "y6", name: "Tenzin O.", location: "Kathmandu, Nepal",        interests: ["Meditation", "Ayurveda"],       style: "Tibetan Buddhist",       intention: "Walking the path with an open heart.",           avatarColor: "#C084FC" },
];

export type ConsciousMatch = {
  id: string;
  name: string;
  location: string;
  intention: string;
  interests: string[];
  practices: string[];
  connectionTypes: string[];
  avatarColor: string;
};

export const consciousMatches: ConsciousMatch[] = [
  { id: "cm1", name: "Sofia",  location: "Barcelona, Spain", intention: "Looking to grow alongside someone grounded.",    interests: ["Yoga", "Plant-Based Living"],      practices: ["Meditation", "Journaling"],   connectionTypes: ["Meditation partner", "Conscious dating"],  avatarColor: "#FFB703" },
  { id: "cm2", name: "Noah",   location: "Portland, USA",    intention: "Seeking a wellness friend to grow with.",        interests: ["Breathwork", "Service"],           practices: ["Breathwork", "Volunteering"],  connectionTypes: ["Wellness friend", "Volunteer partner"],    avatarColor: "#64D6A2" },
  { id: "cm3", name: "Aiko",   location: "Kyoto, Japan",     intention: "Craving deep, quiet conversation.",              interests: ["Spiritual Growth", "Meditation"],  practices: ["Zen", "Tea Ceremony"],        connectionTypes: ["Spiritual conversation", "Yoga friend"],   avatarColor: "#FFD166" },
  { id: "cm4", name: "Liam",   location: "Dublin, Ireland",  intention: "Open to conscious dating, rooted in honesty.",   interests: ["Yoga", "Conscious Dating"],        practices: ["Yoga", "Breathwork"],         connectionTypes: ["Conscious dating", "Event companion"],     avatarColor: "#6FA8FF" },
  { id: "cm5", name: "Priya",  location: "Mumbai, India",    intention: "Looking for a meditation partner nearby.",       interests: ["Meditation", "Ayurveda"],          practices: ["Vipassana", "Ayurveda"],      connectionTypes: ["Meditation partner", "Wellness friend"],   avatarColor: "#9B7CFF" },
];

export type HelpCategory = {
  id: string;
  label: string;
  labelEs: string;
  icon: string;
};

export const helpCategories: HelpCategory[] = [
  { id: "cold",      label: "Cold / clothing",   labelEs: "Frío / abrigo",       icon: "wind" },
  { id: "food",      label: "Food",              labelEs: "Comida",              icon: "coffee" },
  { id: "water",     label: "Water",             labelEs: "Agua",                icon: "droplet" },
  { id: "shelter",   label: "Shelter",           labelEs: "Refugio",             icon: "home" },
  { id: "medical",   label: "Health",            labelEs: "Salud",               icon: "heart" },
  { id: "emotional", label: "Emotional support", labelEs: "Apoyo emocional",     icon: "smile" },
  { id: "elderly",   label: "Elderly person",    labelEs: "Persona mayor",       icon: "user" },
  { id: "family",    label: "Child or family",   labelEs: "Niño o familia",      icon: "users" },
  { id: "lost",      label: "Lost person",       labelEs: "Persona perdida",     icon: "map-pin" },
  { id: "animal",    label: "Animal",            labelEs: "Animal",              icon: "feather" },
  { id: "other",     label: "Other",             labelEs: "Otro",                icon: "alert-circle" },
];

export type HelpRequest = {
  id: string;
  categoryId: string;
  location: string;
  distance: string;
  timePosted: string;
  description: string;
  descriptionEs: string;
};

export const helpRequests: HelpRequest[] = [
  {
    id: "h1",
    categoryId: "cold",
    location: "Near Collins Ave",
    distance: "0.4 mi",
    timePosted: "12 min ago",
    description: "A person is sleeping on the sidewalk and appears very cold. Needs clothing or assistance.",
    descriptionEs: "Una persona está durmiendo en la vereda y parece tener mucho frío. Necesita abrigo o asistencia.",
  },
  {
    id: "h2",
    categoryId: "food",
    location: "Near the station",
    distance: "0.6 mi",
    timePosted: "28 min ago",
    description: "An older person is sitting near the station and appears to need food and water.",
    descriptionEs: "Una persona mayor está sentada cerca de la estación y parece necesitar comida y agua.",
  },
  {
    id: "h3",
    categoryId: "animal",
    location: "Elm Street Alley",
    distance: "1.6 mi",
    timePosted: "3 hr ago",
    description: "A small dog, thin and limping, has been seen in the same alley for a second day.",
    descriptionEs: "Un perrito flaco y rengueando fue visto en el mismo callejón por segundo día.",
  },
  {
    id: "h4",
    categoryId: "emotional",
    location: "Central Library Steps",
    distance: "0.2 mi",
    timePosted: "2 hr ago",
    description: "A young person sitting alone, visibly distressed. Just needs someone kind to check in.",
    descriptionEs: "Una persona joven sentada sola, visiblemente angustiada. Solo necesita que alguien amable se acerque.",
  },
  {
    id: "h5",
    categoryId: "lost",
    location: "Market Square",
    distance: "0.9 mi",
    timePosted: "45 min ago",
    description: "An elderly woman appears disoriented and can't find her way home.",
    descriptionEs: "Una mujer mayor parece desorientada y no recuerda cómo llegar a su casa.",
  },
];

export const globalStats = {
  breathingNow: 284613,
  todayTotal: 1928442,
  countriesActive: 142,
};
