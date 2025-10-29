import { MoodKey } from "./moods";

export type MoodEntry = {
  date: string;
  mood: MoodKey | null;
  note?: string;
};

export type MoodStore = Record<string, MoodEntry>;

const KEY = "mood-tracker:v1";

export function loadStore(): MoodStore {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as MoodStore) : {};
  } catch {
    return {};
  }
}

export function saveStore(store: MoodStore) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(store));
}

export function upsertEntry(entry: MoodEntry) {
  const store = loadStore();
  store[entry.date] = entry;
  saveStore(store);
}

export function getEntry(date: string): MoodEntry | undefined {
  const store = loadStore();
  return store[date];
}

export function getLast7DaysEntries(reference: Date): MoodEntry[] {
  const store = loadStore();
  const out: MoodEntry[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(reference);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    out.push(store[key] ?? { date: key, mood: null, note: "" });
  }
  return out;
}
