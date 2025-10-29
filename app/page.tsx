"use client";

import { useEffect, useState } from "react";
import MoodPicker from "@/components/MoodPicker";
import NotesInput from "@/components/NotesInput";
import { useMoodEntry } from "@/hooks/useMoodData";
import { todayISO } from "@/lib/utils";
import { type MoodKey } from "@/lib/moods";

export default function Home() {
  const [date, setDate] = useState<string>("");
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    setDate(todayISO());
  }, []);
  const { entry, save } = useMoodEntry(date);

  const mood = entry?.mood ?? null;
  const note = entry?.note ?? "";

  function onSave(m: MoodKey | null, n: string) {
    save({ date, mood: m, note: n });
  }

  return (
    <div className="grid gap-4">
      <div className="soft-card p-4">
        <div className="flex items-center gap-3">
          <div className="text-sm">Fecha</div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="chip bg-white/80"
          />
        </div>
      </div>

      <div className="soft-card p-4">
        <div className="mb-2 text-lg font-medium">¿Cómo te sientes hoy?</div>
        {mounted && <MoodPicker value={mood} onChange={(m) => onSave(m, note)} />}
      </div>

      <div className="soft-card p-4">
        <div className="mb-2 text-lg font-medium">Notas</div>
        {mounted && <NotesInput value={note} onChange={(v) => onSave(mood, v)} />}
      </div>
    </div>
  );
}
