"use client";

import { PureComponent } from "react";
import { Pie, PieChart, Cell, Legend, ResponsiveContainer } from "recharts";
import { MOODS } from "@/lib/moods";
import { useWeekly } from "@/hooks/useMoodData";

export default function StatsChart() {
  const { stats } = useWeekly(new Date());
  const data = MOODS.map((m) => ({
    name: m.label,
    value: stats.counts[m.key] ?? 0,
    color: m.color,
  })).filter((d) => d.value > 0);

  return (
    <div className="soft-card p-4 h-80">
      <div className="mb-3 text-lg font-medium">Resumen semanal</div>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={100}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.color} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
