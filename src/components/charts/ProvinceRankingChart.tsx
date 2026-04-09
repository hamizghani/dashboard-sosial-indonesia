"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer, LabelList,
} from "recharts";
import { getTopProvinsi, KAWASAN_COLORS } from "@/data/socialData";

interface Props {
  year: number;
  metric: "kemiskinan" | "pengangguran";
  topN?: number;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 shadow-lg rounded-xl p-3 text-xs">
      <div className="font-bold text-slate-700 mb-1">{d.provinsi}</div>
      <div className="text-slate-500">{d.kawasan}</div>
      <div className="font-bold mt-1" style={{ color: payload[0].color }}>
        {payload[0].value.toFixed(2)}%
      </div>
    </div>
  );
};

export default function ProvinceRankingChart({ year, metric, topN = 10 }: Props) {
  const data = getTopProvinsi(metric, year, topN).map(p => ({
    provinsi: p.provinsi,
    kawasan: p.kawasan,
    value: p[metric][year],
  }));

  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 10, right: 60, left: 140, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fontSize: 11, fill: "#64748b" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
          tickFormatter={v => `${v}%`}
        />
        <YAxis
          type="category"
          dataKey="provinsi"
          tick={{ fontSize: 11, fill: "#475569" }}
          tickLine={false}
          axisLine={false}
          width={135}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8fafc" }} />
        <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={22}>
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={KAWASAN_COLORS[entry.kawasan] ?? "#1C4587"}
              opacity={0.85}
            />
          ))}
          <LabelList
            dataKey="value"
            position="right"
            formatter={(v: unknown) => `${(v as number).toFixed(1)}%`}
            style={{ fontSize: "11px", fill: "#64748b", fontWeight: 600 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
