export type MoodKey = "happy" | "calm" | "sad" | "anxious" | "tired" | "neutral";

export type MoodDef = {
  key: MoodKey;
  label: string;
  emoji: string;
  color: string;
};

export const MOODS: MoodDef[] = [
  { key: "happy", label: "Feliz", emoji: "😊", color: "#F9E48D" },
  { key: "calm", label: "Tranquilo", emoji: "😌", color: "#C9D8A2" },
  { key: "sad", label: "Triste", emoji: "😢", color: "#D5C4E3" },
  { key: "anxious", label: "Ansioso", emoji: "😰", color: "#F7C6D9" },
  { key: "tired", label: "Cansado", emoji: "😴", color: "#B7D5E5" },
  { key: "neutral", label: "Neutral", emoji: "🙂", color: "#E6E6E6" },
];

export const moodByKey = Object.fromEntries(MOODS.map(m => [m.key, m]));
