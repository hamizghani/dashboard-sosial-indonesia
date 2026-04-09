"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { getNationalTrendData } from "@/data/socialData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 shadow-lg rounded-xl p-3 text-xs min-w-[180px]">
      <div className="font-bold text-slate-700 mb-2">Tahun {label}</div>
      {payload.map((entry: any) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 mb-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: entry.color }} />
            <span className="text-slate-600">{entry.name}</span>
          </span>
          <span className="font-semibold" style={{ color: entry.color }}>
            {entry.dataKey === "ipm" ? entry.value.toFixed(2) : `${entry.value.toFixed(2)}%`}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function TrendChart() {
  const data = getNationalTrendData();
  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart data={data} margin={{ top: 10, right: 60, left: 10, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis
          dataKey="year"
          tick={{ fontSize: 12, fill: "#64748b" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
        />
        <YAxis
          yAxisId="left"
          tick={{ fontSize: 11, fill: "#64748b" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={v => `${v}%`}
          domain={[0, 14]}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          tick={{ fontSize: 11, fill: "#64748b" }}
          tickLine={false}
          axisLine={false}
          domain={[65, 80]}
          tickFormatter={v => v.toFixed(0)}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
          formatter={(value) => <span className="text-slate-600">{value}</span>}
        />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="kemiskinan"
          name="Kemiskinan (%)"
          stroke="#E84646"
          strokeWidth={2.5}
          dot={{ r: 5, fill: "#E84646", stroke: "white", strokeWidth: 2 }}
          activeDot={{ r: 7 }}
        />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="pengangguran"
          name="Pengangguran (%)"
          stroke="#1C4587"
          strokeWidth={2.5}
          dot={{ r: 5, fill: "#1C4587", stroke: "white", strokeWidth: 2 }}
          activeDot={{ r: 7 }}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="ipm"
          name="IPM"
          stroke="#2E7D32"
          strokeWidth={2.5}
          strokeDasharray="5 3"
          dot={{ r: 5, fill: "#2E7D32", stroke: "white", strokeWidth: 2 }}
          activeDot={{ r: 7 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
