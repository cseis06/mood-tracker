"use client";

import { MOODS, moodByKey, type MoodKey } from "@/lib/moods";
import { cn } from "@/lib/utils";

type Props = {
  value: MoodKey | null;
  onChange: (mood: MoodKey) => void;
};

export default function MoodPicker({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {MOODS.map((m) => (
        <button
          key={m.key}
          onClick={() => onChange(m.key)}
          className={cn(
            "soft-card soft-pressable flex items-center gap-2 px-3 py-2",
            value === m.key && "ring-2 ring-black/10"
          )}
          style={{ backgroundColor: value === m.key ? m.color + "33" : undefined }}
        >
          <span className="text-xl">{m.emoji}</span>
          <span className="text-sm" style={{ color: m.color }}>{m.label}</span>
        </button>
      ))}
    </div>
  );
}
