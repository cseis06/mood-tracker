"use client";

import dynamic from "next/dynamic";

const CalendarGrid = dynamic(() => import("@/components/CalendarGrid"), { ssr: false });

export default function CalendarPage() {
  return (
    <div className="grid gap-4">
      <CalendarGrid />
    </div>
  );
}
