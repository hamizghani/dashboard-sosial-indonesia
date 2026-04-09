"use client";

import { useState, useMemo } from "react";
import { Search, ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";
import { provinsiData, KAWASAN_COLORS, YEARS } from "@/data/socialData";

type SortKey = "provinsi" | "kawasan" | "kemiskinan" | "pengangguran" | "ipm";
type SortDir = "asc" | "desc";

interface Props {
  year: number;
  kawasanFilter?: string;
}

export default function DataTable({ year, kawasanFilter = "Semua" }: Props) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("kemiskinan");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const tableData = useMemo(() => {
    let filtered = provinsiData.map(p => ({
      provinsi: p.provinsi,
      kawasan: p.kawasan,
      kemiskinan: p.kemiskinan[year] ?? 0,
      pengangguran: p.pengangguran[year] ?? 0,
      ipm: p.ipm[year] ?? 0,
      kemiskinanTrend: year > 2020 ? +(p.kemiskinan[year] - p.kemiskinan[year - 1]).toFixed(2) : 0,
      pengangguranTrend: year > 2020 ? +(p.pengangguran[year] - p.pengangguran[year - 1]).toFixed(2) : 0,
    }));

    if (kawasanFilter !== "Semua") {
      filtered = filtered.filter(d => d.kawasan === kawasanFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      filtered = filtered.filter(d =>
        d.provinsi.toLowerCase().includes(q) || d.kawasan.toLowerCase().includes(q)
      );
    }

    filtered.sort((a, b) => {
      const va = a[sortKey as keyof typeof a] as number | string;
      const vb = b[sortKey as keyof typeof b] as number | string;
      const cmp = typeof va === "string" ? va.localeCompare(vb as string) : (va as number) - (vb as number);
      return sortDir === "asc" ? cmp : -cmp;
    });

    return filtered;
  }, [year, kawasanFilter, search, sortKey, sortDir]);

  const totalPages = Math.ceil(tableData.length / pageSize);
  const paged = tableData.slice((page - 1) * pageSize, page * pageSize);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
    setPage(1);
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown size={12} className="text-slate-300" />;
    return sortDir === "asc"
      ? <ArrowUp size={12} className="text-[#1C4587]" />
      : <ArrowDown size={12} className="text-[#1C4587]" />;
  };

  const TrendBadge = ({ val }: { val: number }) => {
    if (val === 0) return <span className="text-slate-300">—</span>;
    const color = val < 0 ? "text-green-600 bg-green-50" : "text-red-500 bg-red-50";
    return (
      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold ${color}`}>
        {val > 0 ? "+" : ""}{val.toFixed(2)}
      </span>
    );
  };

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Cari provinsi atau kawasan..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1C4587]/20 focus:border-[#1C4587]"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto scrollbar-thin rounded-lg border border-slate-100">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left px-4 py-3 text-slate-500 font-semibold whitespace-nowrap">#</th>
              {([
                { key: "provinsi", label: "Provinsi" },
                { key: "kawasan", label: "Kawasan" },
                { key: "kemiskinan", label: "Kemiskinan (%)" },
                { key: "pengangguran", label: "Pengangguran (%)" },
                { key: "ipm", label: "IPM" },
              ] as { key: SortKey; label: string }[]).map(col => (
                <th
                  key={col.key}
                  className="text-left px-4 py-3 text-slate-500 font-semibold cursor-pointer hover:text-slate-700 whitespace-nowrap select-none"
                  onClick={() => toggleSort(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    <SortIcon col={col.key} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map((row, idx) => (
              <tr
                key={row.provinsi}
                className="border-t border-slate-50 hover:bg-slate-50/60 transition-colors"
              >
                <td className="px-4 py-2.5 text-slate-400">{(page - 1) * pageSize + idx + 1}</td>
                <td className="px-4 py-2.5 font-semibold text-slate-700">{row.provinsi}</td>
                <td className="px-4 py-2.5">
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                    style={{
                      background: (KAWASAN_COLORS[row.kawasan] ?? "#64748b") + "22",
                      color: KAWASAN_COLORS[row.kawasan] ?? "#64748b",
                    }}
                  >
                    {row.kawasan}
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#E84646]"
                        style={{ width: `${Math.min((row.kemiskinan / 30) * 100, 100)}%` }}
                      />
                    </div>
                    <span className="font-semibold text-slate-700">{row.kemiskinan.toFixed(2)}%</span>
                    {year > 2020 && <TrendBadge val={row.kemiskinanTrend} />}
                  </div>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1C4587]"
                        style={{ width: `${Math.min((row.pengangguran / 12) * 100, 100)}%` }}
                      />
                    </div>
                    <span className="font-semibold text-slate-700">{row.pengangguran.toFixed(2)}%</span>
                    {year > 2020 && <TrendBadge val={row.pengangguranTrend} />}
                  </div>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-700">{row.ipm.toFixed(2)}</span>
                    <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2E7D32]"
                        style={{ width: `${Math.min(((row.ipm - 55) / 35) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
            {paged.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                  Tidak ada data ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{tableData.length} provinsi ditemukan</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-7 h-7 rounded-lg font-semibold transition-colors ${
                  p === page ? "bg-[#1C4587] text-white" : "hover:bg-slate-100 text-slate-600"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
