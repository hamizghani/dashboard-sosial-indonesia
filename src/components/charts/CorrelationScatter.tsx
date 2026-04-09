"use client";

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Label } from "recharts";
import { getScatterData, KAWASAN_COLORS, getAllKawasan } from "@/data/socialData";

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 shadow-lg rounded-xl p-3 text-xs min-w-[170px]">
      <div className="font-bold text-slate-700 mb-1">{d.provinsi}</div>
      <div className="text-slate-400 text-[10px] mb-2">{d.kawasan}</div>
      <div className="space-y-1">
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">Kemiskinan</span>
          <span className="font-semibold text-[#E84646]">{d.kemiskinan.toFixed(2)}%</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">Pengangguran</span>
          <span className="font-semibold text-[#1C4587]">{d.pengangguran.toFixed(2)}%</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-500">IPM (avg)</span>
          <span className="font-semibold text-[#2E7D32]">{d.ipm.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default function CorrelationScatter() {
  const allData = getScatterData();
  const kawasanList = getAllKawasan();

  return (
    <ResponsiveContainer width="100%" height={360}>
      <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis
          type="number"
          dataKey="kemiskinan"
          name="Kemiskinan"
          tick={{ fontSize: 11, fill: "#64748b" }}
          tickLine={false}
          axisLine={{ stroke: "#e2e8f0" }}
          tickFormatter={v => `${v}%`}
          domain={[0, 30]}
        >
          <Label value="Tingkat Kemiskinan (%)" position="insideBottom" offset={-20} style={{ fontSize: 11, fill: "#94a3b8" }} />
        </XAxis>
        <YAxis
          type="number"
          dataKey="pengangguran"
          name="Pengangguran"
          tick={{ fontSize: 11, fill: "#64748b" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={v => `${v}%`}
        >
          <Label value="Tingkat Pengangguran (%)" angle={-90} position="insideLeft" style={{ fontSize: 11, fill: "#94a3b8" }} />
        </YAxis>
        <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: "3 3" }} />
        <Legend
          wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }}
          formatter={(value) => <span className="text-slate-600">{value}</span>}
        />
        {kawasanList.map(kawasan => (
          <Scatter
            key={kawasan}
            name={kawasan}
            data={allData.filter(d => d.kawasan === kawasan)}
            fill={KAWASAN_COLORS[kawasan]}
            fillOpacity={0.8}
          />
        ))}
      </ScatterChart>
    </ResponsiveContainer>
  );
}
