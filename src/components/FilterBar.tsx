"use client";

import { Filter, Calendar, MapPin } from "lucide-react";
import { YEARS, getAllKawasan } from "@/data/socialData";

interface FilterBarProps {
  selectedYear: number;
  onYearChange: (year: number) => void;
  selectedKawasan: string;
  onKawasanChange: (kawasan: string) => void;
  metric: "kemiskinan" | "pengangguran";
  onMetricChange: (metric: "kemiskinan" | "pengangguran") => void;
}

export default function FilterBar({
  selectedYear,
  onYearChange,
  selectedKawasan,
  onKawasanChange,
  metric,
  onMetricChange,
}: FilterBarProps) {
  const kawasanList = ["Semua", ...getAllKawasan()];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 px-5 py-3 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2 text-slate-500">
        <Filter size={15} />
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Filter</span>
      </div>

      {/* Year selector */}
      <div className="flex items-center gap-2">
        <Calendar size={14} className="text-[#1C4587]" />
        <span className="text-xs text-slate-500 font-medium">Tahun:</span>
        <div className="flex gap-1">
          {YEARS.map(year => (
            <button
              key={year}
              onClick={() => onYearChange(year)}
              className={`
                px-3 py-1 rounded-full text-xs font-semibold transition-all duration-150
                ${selectedYear === year
                  ? "bg-[#1C4587] text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }
              `}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      <div className="h-5 w-px bg-slate-200 hidden sm:block" />

      {/* Kawasan selector */}
      <div className="flex items-center gap-2">
        <MapPin size={14} className="text-[#1C4587]" />
        <span className="text-xs text-slate-500 font-medium">Kawasan:</span>
        <select
          value={selectedKawasan}
          onChange={e => onKawasanChange(e.target.value)}
          className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 bg-white text-slate-700 focus:ring-2 focus:ring-[#1C4587]/20 focus:border-[#1C4587] outline-none cursor-pointer"
        >
          {kawasanList.map(k => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
      </div>

      <div className="h-5 w-px bg-slate-200 hidden sm:block" />

      {/* Metric toggle */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 font-medium">Indikator:</span>
        <div className="flex rounded-lg border border-slate-200 overflow-hidden">
          <button
            onClick={() => onMetricChange("kemiskinan")}
            className={`px-3 py-1 text-xs font-semibold transition-all ${
              metric === "kemiskinan"
                ? "bg-[#E84646] text-white"
                : "bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            Kemiskinan
          </button>
          <button
            onClick={() => onMetricChange("pengangguran")}
            className={`px-3 py-1 text-xs font-semibold transition-all ${
              metric === "pengangguran"
                ? "bg-[#1C4587] text-white"
                : "bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            Pengangguran
          </button>
        </div>
      </div>
    </div>
  );
}
