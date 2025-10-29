"use client";

import dynamic from "next/dynamic";

const StatsChart = dynamic(() => import("@/components/StatsChart"), { ssr: false });

export default function StatsPage() {
  return (
    <div className="grid gap-4">
      <StatsChart />
    </div>
  );
}
