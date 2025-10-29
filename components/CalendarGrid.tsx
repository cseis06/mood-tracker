"use client";

import { addDays, endOfMonth, format, startOfMonth, startOfWeek } from "date-fns";
import { loadStore } from "@/lib/storage";
import { moodByKey } from "@/lib/moods";

export default function CalendarGrid() {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const monthEnd = endOfMonth(today);
  const days: Date[] = [];
  for (let i = 0; i < 42; i++) days.push(addDays(gridStart, i));
  const store = typeof window !== "undefined" ? loadStore() : {};

  return (
    <div className="soft-card p-4">
      <div className="mb-3 text-lg font-medium">{format(today, "MMMM yyyy")}</div>
      <div className="grid grid-cols-7 gap-2">
        {days.map((d, idx) => {
          const key = d.toISOString().slice(0, 10);
          const entry = store[key];
          const inMonth = d >= monthStart && d <= monthEnd;
          const dotColor = entry?.mood ? moodByKey[entry.mood]?.color : undefined;
          return (
            <div key={idx} className="aspect-square rounded-xl border border-black/5 p-1 flex flex-col items-center justify-center bg-white/60">
              <div className="text-xs text-black/80">{format(d, "d")}</div>
              {entry?.mood ? (
                <div
                  className="mt-1 h-3 w-3 rounded-full"
                  style={{ background: dotColor, boxShadow: `0 0 0 6px ${inMonth ? "transparent" : "#0000000f"}` }}
                />
              ) : (
                <div className="mt-1 h-3 w-3 rounded-full bg-black/10" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
