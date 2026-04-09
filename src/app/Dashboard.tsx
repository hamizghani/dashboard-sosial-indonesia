"use client";

import { useState } from "react";
import {
  BarChart2, TrendingDown, Users, Globe, Database, AlertTriangle,
} from "lucide-react";
import dynamic from "next/dynamic";

import KPICard from "@/components/KPICard";
import FilterBar from "@/components/FilterBar";
import ChartCard from "@/components/ChartCard";
import DataTable from "@/components/DataTable";
import HeatmapChart from "@/components/charts/HeatmapChart";
import { getKPISummary } from "@/data/socialData";

const TrendChart = dynamic(() => import("@/components/charts/TrendChart"), { ssr: false });
const ProvinceRankingChart = dynamic(() => import("@/components/charts/ProvinceRankingChart"), { ssr: false });
const DonutChart = dynamic(() => import("@/components/charts/DonutChart"), { ssr: false });
const CorrelationScatter = dynamic(() => import("@/components/charts/CorrelationScatter"), { ssr: false });
const RegionalBarChart = dynamic(() => import("@/components/charts/RegionalBarChart"), { ssr: false });

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState(2024);
  const [selectedKawasan, setSelectedKawasan] = useState("Semua");
  const [metric, setMetric] = useState<"kemiskinan" | "pengangguran">("kemiskinan");

  const kpi = getKPISummary(selectedYear);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header
        className="text-white px-6 md:px-10 py-7 shadow-lg"
        style={{ background: "linear-gradient(135deg, #1C4587 0%, #0D2B5E 100%)" }}
      >
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="p-2 rounded-lg bg-white/10">
                  <BarChart2 size={22} className="text-white" />
                </div>
                <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                  Dashboard Masalah Sosial Indonesia
                </h1>
              </div>
              <p className="text-sm text-white/70 ml-[46px]">
                Analisis Kemiskinan &amp; Pengangguran 34 Provinsi | 2020–2024
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:ml-auto">
              {[
                { icon: <Database size={11} />, label: "170 Data Points" },
                { icon: <Globe size={11} />, label: "34 Provinsi" },
                { icon: <BarChart2 size={11} />, label: "5 Tahun" },
                { icon: <Users size={11} />, label: "Sumber: BPS RI" },
              ].map(b => (
                <span
                  key={b.label}
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-default"
                >
                  {b.icon}{b.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-4 md:px-8 py-6 space-y-6">
        {/* Filter Bar */}
        <FilterBar
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          selectedKawasan={selectedKawasan}
          onKawasanChange={setSelectedKawasan}
          metric={metric}
          onMetricChange={setMetric}
        />

        {/* KPI Cards */}
        <section className="flex flex-wrap gap-4">
          <KPICard
            label="Rata² Kemiskinan"
            value={`${kpi.poverty}%`}
            subtitle={`Seluruh Indonesia ${selectedYear}`}
            trend={kpi.povertyTrend}
            variant="danger"
            icon={<AlertTriangle size={16} />}
          />
          <KPICard
            label="Rata² Pengangguran"
            value={`${kpi.unemployment}%`}
            subtitle="Tingkat Pengangguran Terbuka"
            variant="warning"
            icon={<Users size={16} />}
          />
          <KPICard
            label="Rata² IPM"
            value={kpi.ipm.toFixed(2)}
            subtitle="Indeks Pembangunan Manusia"
            variant="success"
            icon={<TrendingDown size={16} />}
          />
          <KPICard
            label="Provinsi Termiskin"
            value={kpi.poorest.provinsi}
            subtitle={`${kpi.poorest.kemiskinan[selectedYear]?.toFixed(2)}% (${selectedYear})`}
            variant="default"
            icon={<Globe size={16} />}
          />
          <KPICard
            label="Total Provinsi"
            value="34"
            subtitle="Seluruh provinsi Indonesia"
            variant="default"
            icon={<Database size={16} />}
          />
        </section>

        {/* National Trend */}
        <ChartCard
          title="Tren Nasional 2020–2024"
          subtitle="Kemiskinan, Pengangguran & Indeks Pembangunan Manusia"
        >
          <TrendChart />
        </ChartCard>

        {/* Province Ranking + Donut */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title={`Top 10 Provinsi — ${metric === "kemiskinan" ? "Kemiskinan" : "Pengangguran"} Tertinggi`}
            subtitle={`Data tahun ${selectedYear}`}
          >
            <ProvinceRankingChart year={selectedYear} metric={metric} />
          </ChartCard>

          <ChartCard
            title="Distribusi per Kawasan"
            subtitle={`Rata-rata ${metric === "kemiskinan" ? "kemiskinan" : "pengangguran"} tahun ${selectedYear}`}
          >
            <DonutChart year={selectedYear} metric={metric} />
          </ChartCard>
        </div>

        {/* Heatmap */}
        <ChartCard
          title="Heatmap Kemiskinan per Kawasan & Tahun"
          subtitle="Rata-rata tingkat kemiskinan (%) per kawasan"
        >
          <HeatmapChart />
        </ChartCard>

        {/* Scatter + Regional Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="Korelasi Kemiskinan vs Pengangguran"
            subtitle="Rata-rata 2020–2024 per provinsi, dikelompokkan per kawasan"
          >
            <CorrelationScatter />
          </ChartCard>

          <ChartCard
            title="Kemiskinan per Kawasan per Tahun"
            subtitle="Perbandingan antar kawasan 2020–2024"
          >
            <RegionalBarChart />
          </ChartCard>
        </div>

        {/* Data Table */}
        <ChartCard
          title="Tabel Data Provinsi"
          subtitle={`Semua indikator tahun ${selectedYear} — klik header kolom untuk mengurutkan`}
        >
          <DataTable year={selectedYear} kawasanFilter={selectedKawasan} />
        </ChartCard>
      </main>

      {/* Footer */}
      <footer
        className="text-white/60 text-center py-4 text-xs"
        style={{ background: "#1C4587" }}
      >
        Dashboard Masalah Sosial Indonesia | Kemiskinan &amp; Pengangguran 2020–2024 |
        Sumber: Data berbasis BPS RI | Built with Next.js &amp; Recharts
      </footer>
    </div>
  );
}
