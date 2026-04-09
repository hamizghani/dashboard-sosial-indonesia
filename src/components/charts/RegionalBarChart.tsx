"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { getRegionalBarData, getAllKawasan, KAWASAN_COLORS } from "@/data/socialData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 shadow-lg rounded-xl p-3 text-xs min-w-[200px]">
      <div className="font-bold text-slate-700 mb-2">Tahun {label}</div>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center justify-between gap-3 mb-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: entry.fill }} />
            <span className="text-slate-600">{entry.name}</span>
          </span>
          <span className="font-semibold" style={{ color: entry.fill }}>
            {entry.value?.toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  );
};

export default function RegionalBarChart() {
  const data = getRegionalBarData();
  const kawasanList = getAllKawasan();

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis
          dataKey="year"
          tick={{ fontSize: 11, fill: "#64748b" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#64748b" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={v => `${v}%`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8fafc" }} />
        <Legend
          wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
          formatter={(value) => <span className="text-slate-600">{value}</span>}
        />
        {kawasanList.map(kawasan => (
          <Bar
            key={kawasan}
            dataKey={kawasan}
            fill={KAWASAN_COLORS[kawasan]}
            maxBarSize={16}
            radius={[2, 2, 0, 0]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
