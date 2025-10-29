"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getEntry, upsertEntry, getLast7DaysEntries, type MoodEntry } from "@/lib/storage";

export function useMoodEntry(dateISO: string) {
  const [entry, setEntry] = useState<MoodEntry | undefined>(undefined);

  useEffect(() => {
    setEntry(getEntry(dateISO));
  }, [dateISO]);

  const save = useCallback((next: MoodEntry) => {
    upsertEntry(next);
    setEntry(next);
  }, []);

  return { entry, save };
}

export function useWeekly(reference: Date) {
  const [data, setData] = useState<MoodEntry[]>([]);

  useEffect(() => {
    setData(getLast7DaysEntries(reference));
  }, [reference]);

  const stats = useMemo(() => {
    const total = data.length || 1;
    const counts: Record<string, number> = {};
    for (const e of data) {
      const k = e.mood ?? "none";
      counts[k] = (counts[k] ?? 0) + 1;
    }
    return { total, counts };
  }, [data]);

  return { data, stats };
}
