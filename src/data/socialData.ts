export const YEARS = [2020, 2021, 2022, 2023, 2024] as const;
export type Year = (typeof YEARS)[number];

export const KAWASAN_COLORS: Record<string, string> = {
  "Sumatera": "#1C4587",
  "Jawa": "#E84646",
  "Kalimantan": "#F57C00",
  "Sulawesi": "#7B1FA2",
  "Bali & Nusa Tenggara": "#2E7D32",
  "Maluku & Papua": "#00838F",
};

export interface ProvinsiData {
  provinsi: string;
  kawasan: string;
  kemiskinan: Record<number, number>;
  pengangguran: Record<number, number>;
  ipm: Record<number, number>;
}

export const provinsiData: ProvinsiData[] = [
  // SUMATERA
  { provinsi: "Aceh", kawasan: "Sumatera", kemiskinan: { 2020: 15.43, 2021: 15.33, 2022: 14.75, 2023: 14.45, 2024: 14.24 }, pengangguran: { 2020: 6.59, 2021: 6.30, 2022: 5.75, 2023: 5.45, 2024: 5.12 }, ipm: { 2020: 71.99, 2021: 72.18, 2022: 72.80, 2023: 73.24, 2024: 73.75 } },
  { provinsi: "Sumatera Utara", kawasan: "Sumatera", kemiskinan: { 2020: 9.01, 2021: 8.82, 2022: 8.33, 2023: 8.15, 2024: 8.05 }, pengangguran: { 2020: 6.91, 2021: 6.59, 2022: 6.02, 2023: 5.89, 2024: 5.76 }, ipm: { 2020: 71.77, 2021: 72.00, 2022: 72.71, 2023: 73.29, 2024: 73.84 } },
  { provinsi: "Sumatera Barat", kawasan: "Sumatera", kemiskinan: { 2020: 6.56, 2021: 6.41, 2022: 5.92, 2023: 5.76, 2024: 5.66 }, pengangguran: { 2020: 6.98, 2021: 6.66, 2022: 5.76, 2023: 5.42, 2024: 5.34 }, ipm: { 2020: 72.38, 2021: 72.65, 2022: 73.37, 2023: 74.03, 2024: 74.52 } },
  { provinsi: "Riau", kawasan: "Sumatera", kemiskinan: { 2020: 7.24, 2021: 7.09, 2022: 6.89, 2023: 6.52, 2024: 6.35 }, pengangguran: { 2020: 6.32, 2021: 4.90, 2022: 4.45, 2023: 4.23, 2024: 4.32 }, ipm: { 2020: 72.71, 2021: 72.94, 2022: 73.53, 2023: 74.04, 2024: 74.52 } },
  { provinsi: "Jambi", kawasan: "Sumatera", kemiskinan: { 2020: 7.62, 2021: 7.45, 2022: 7.31, 2023: 7.01, 2024: 6.97 }, pengangguran: { 2020: 5.13, 2021: 4.99, 2022: 4.32, 2023: 4.12, 2024: 4.21 }, ipm: { 2020: 71.29, 2021: 71.57, 2022: 72.14, 2023: 72.69, 2024: 73.16 } },
  { provinsi: "Sumatera Selatan", kawasan: "Sumatera", kemiskinan: { 2020: 13.28, 2021: 12.97, 2022: 11.95, 2023: 11.78, 2024: 11.42 }, pengangguran: { 2020: 5.51, 2021: 5.23, 2022: 4.56, 2023: 4.45, 2024: 4.36 }, ipm: { 2020: 69.69, 2021: 69.90, 2022: 70.51, 2023: 71.21, 2024: 71.81 } },
  { provinsi: "Bengkulu", kawasan: "Sumatera", kemiskinan: { 2020: 15.30, 2021: 15.22, 2022: 14.62, 2023: 14.34, 2024: 14.35 }, pengangguran: { 2020: 3.22, 2021: 3.14, 2022: 2.98, 2023: 2.92, 2024: 3.42 }, ipm: { 2020: 71.40, 2021: 71.64, 2022: 72.17, 2023: 72.73, 2024: 73.25 } },
  { provinsi: "Lampung", kawasan: "Sumatera", kemiskinan: { 2020: 12.34, 2021: 11.67, 2022: 11.44, 2023: 11.11, 2024: 10.82 }, pengangguran: { 2020: 4.67, 2021: 4.67, 2022: 4.52, 2023: 4.25, 2024: 4.03 }, ipm: { 2020: 69.69, 2021: 69.90, 2022: 70.45, 2023: 71.06, 2024: 71.61 } },
  { provinsi: "Kepulauan Bangka Belitung", kawasan: "Sumatera", kemiskinan: { 2020: 4.64, 2021: 4.53, 2022: 4.35, 2023: 4.17, 2024: 4.52 }, pengangguran: { 2020: 5.25, 2021: 5.09, 2022: 4.73, 2023: 4.51, 2024: 4.49 }, ipm: { 2020: 71.67, 2021: 71.86, 2022: 72.45, 2023: 73.20, 2024: 73.72 } },
  { provinsi: "Kepulauan Riau", kawasan: "Sumatera", kemiskinan: { 2020: 6.18, 2021: 6.26, 2022: 6.17, 2023: 5.95, 2024: 5.82 }, pengangguran: { 2020: 10.60, 2021: 9.91, 2022: 8.23, 2023: 7.47, 2024: 7.21 }, ipm: { 2020: 75.59, 2021: 75.79, 2022: 76.46, 2023: 77.07, 2024: 77.45 } },

  // JAWA
  { provinsi: "DKI Jakarta", kawasan: "Jawa", kemiskinan: { 2020: 4.53, 2021: 4.69, 2022: 4.63, 2023: 4.44, 2024: 4.30 }, pengangguran: { 2020: 10.95, 2021: 10.83, 2022: 9.84, 2023: 9.71, 2024: 9.78 }, ipm: { 2020: 80.77, 2021: 80.95, 2022: 81.65, 2023: 82.46, 2024: 82.97 } },
  { provinsi: "Jawa Barat", kawasan: "Jawa", kemiskinan: { 2020: 8.43, 2021: 8.40, 2022: 7.97, 2023: 7.62, 2024: 7.46 }, pengangguran: { 2020: 10.46, 2021: 9.82, 2022: 8.31, 2023: 8.31, 2024: 8.44 }, ipm: { 2020: 72.09, 2021: 72.45, 2022: 73.12, 2023: 73.76, 2024: 74.35 } },
  { provinsi: "Jawa Tengah", kawasan: "Jawa", kemiskinan: { 2020: 11.41, 2021: 11.79, 2022: 10.93, 2023: 10.77, 2024: 10.47 }, pengangguran: { 2020: 6.48, 2021: 5.95, 2022: 5.57, 2023: 5.31, 2024: 5.28 }, ipm: { 2020: 71.87, 2021: 72.12, 2022: 72.79, 2023: 73.39, 2024: 73.96 } },
  { provinsi: "DI Yogyakarta", kawasan: "Jawa", kemiskinan: { 2020: 12.80, 2021: 12.80, 2022: 11.49, 2023: 11.49, 2024: 11.36 }, pengangguran: { 2020: 4.57, 2021: 4.57, 2022: 4.06, 2023: 3.55, 2024: 3.82 }, ipm: { 2020: 79.97, 2021: 80.22, 2022: 80.64, 2023: 80.68, 2024: 81.29 } },
  { provinsi: "Jawa Timur", kawasan: "Jawa", kemiskinan: { 2020: 11.46, 2021: 11.40, 2022: 10.49, 2023: 10.35, 2024: 10.16 }, pengangguran: { 2020: 5.84, 2021: 5.74, 2022: 5.49, 2023: 4.77, 2024: 4.87 }, ipm: { 2020: 71.71, 2021: 72.14, 2022: 72.75, 2023: 73.29, 2024: 73.86 } },
  { provinsi: "Banten", kawasan: "Jawa", kemiskinan: { 2020: 6.91, 2021: 7.10, 2022: 6.63, 2023: 6.32, 2024: 6.18 }, pengangguran: { 2020: 10.64, 2021: 9.16, 2022: 8.72, 2023: 8.56, 2024: 8.62 }, ipm: { 2020: 72.45, 2021: 72.72, 2022: 73.32, 2023: 73.99, 2024: 74.58 } },

  // BALI & NUSA TENGGARA
  { provinsi: "Bali", kawasan: "Bali & Nusa Tenggara", kemiskinan: { 2020: 4.45, 2021: 6.66, 2022: 4.53, 2023: 4.25, 2024: 3.95 }, pengangguran: { 2020: 5.63, 2021: 5.37, 2022: 4.84, 2023: 4.53, 2024: 4.35 }, ipm: { 2020: 75.50, 2021: 75.69, 2022: 76.44, 2023: 77.11, 2024: 77.67 } },
  { provinsi: "Nusa Tenggara Barat", kawasan: "Bali & Nusa Tenggara", kemiskinan: { 2020: 14.23, 2021: 13.53, 2022: 13.81, 2023: 13.85, 2024: 13.25 }, pengangguran: { 2020: 3.94, 2021: 3.94, 2022: 4.23, 2023: 3.95, 2024: 3.76 }, ipm: { 2020: 68.25, 2021: 68.65, 2022: 69.46, 2023: 70.24, 2024: 71.09 } },
  { provinsi: "Nusa Tenggara Timur", kawasan: "Bali & Nusa Tenggara", kemiskinan: { 2020: 21.21, 2021: 20.90, 2022: 20.23, 2023: 20.23, 2024: 20.74 }, pengangguran: { 2020: 3.57, 2021: 3.57, 2022: 3.45, 2023: 3.02, 2024: 3.47 }, ipm: { 2020: 65.19, 2021: 65.28, 2022: 65.90, 2023: 66.74, 2024: 67.50 } },

  // KALIMANTAN
  { provinsi: "Kalimantan Barat", kawasan: "Kalimantan", kemiskinan: { 2020: 7.15, 2021: 6.96, 2022: 6.82, 2023: 6.59, 2024: 6.52 }, pengangguran: { 2020: 5.81, 2021: 5.81, 2022: 5.61, 2023: 5.32, 2024: 4.44 }, ipm: { 2020: 67.66, 2021: 67.90, 2022: 68.63, 2023: 69.51, 2024: 70.25 } },
  { provinsi: "Kalimantan Tengah", kawasan: "Kalimantan", kemiskinan: { 2020: 5.26, 2021: 5.12, 2022: 4.91, 2023: 4.79, 2024: 4.67 }, pengangguran: { 2020: 4.02, 2021: 4.02, 2022: 4.14, 2023: 4.01, 2024: 4.00 }, ipm: { 2020: 70.91, 2021: 71.25, 2022: 71.63, 2023: 72.22, 2024: 72.75 } },
  { provinsi: "Kalimantan Selatan", kawasan: "Kalimantan", kemiskinan: { 2020: 4.83, 2021: 4.72, 2022: 4.67, 2023: 4.62, 2024: 4.57 }, pengangguran: { 2020: 4.74, 2021: 4.74, 2022: 4.56, 2023: 4.42, 2024: 4.63 }, ipm: { 2020: 70.91, 2021: 71.28, 2022: 71.84, 2023: 72.41, 2024: 72.99 } },
  { provinsi: "Kalimantan Timur", kawasan: "Kalimantan", kemiskinan: { 2020: 6.64, 2021: 6.83, 2022: 6.31, 2023: 6.11, 2024: 5.94 }, pengangguran: { 2020: 6.87, 2021: 6.87, 2022: 6.47, 2023: 6.09, 2024: 6.11 }, ipm: { 2020: 76.24, 2021: 76.74, 2022: 77.34, 2023: 77.89, 2024: 78.51 } },
  { provinsi: "Kalimantan Utara", kawasan: "Kalimantan", kemiskinan: { 2020: 6.83, 2021: 6.42, 2022: 6.27, 2023: 5.99, 2024: 5.79 }, pengangguran: { 2020: 4.97, 2021: 4.97, 2022: 4.76, 2023: 4.84, 2024: 4.68 }, ipm: { 2020: 70.63, 2021: 70.87, 2022: 71.83, 2023: 72.45, 2024: 72.97 } },

  // SULAWESI
  { provinsi: "Sulawesi Utara", kawasan: "Sulawesi", kemiskinan: { 2020: 7.78, 2021: 7.62, 2022: 7.34, 2023: 7.34, 2024: 7.41 }, pengangguran: { 2020: 7.65, 2021: 7.65, 2022: 7.52, 2023: 7.24, 2024: 7.31 }, ipm: { 2020: 72.93, 2021: 73.30, 2022: 73.81, 2023: 74.52, 2024: 75.10 } },
  { provinsi: "Sulawesi Tengah", kawasan: "Sulawesi", kemiskinan: { 2020: 13.06, 2021: 12.33, 2022: 12.41, 2023: 12.32, 2024: 12.79 }, pengangguran: { 2020: 3.77, 2021: 3.77, 2022: 3.10, 2023: 2.60, 2024: 2.52 }, ipm: { 2020: 69.55, 2021: 69.79, 2022: 70.28, 2023: 71.05, 2024: 71.70 } },
  { provinsi: "Sulawesi Selatan", kawasan: "Sulawesi", kemiskinan: { 2020: 9.07, 2021: 8.78, 2022: 8.66, 2023: 8.49, 2024: 8.22 }, pengangguran: { 2020: 6.31, 2021: 6.31, 2022: 5.84, 2023: 5.59, 2024: 5.48 }, ipm: { 2020: 71.93, 2021: 72.24, 2022: 72.82, 2023: 73.33, 2024: 73.89 } },
  { provinsi: "Sulawesi Tenggara", kawasan: "Sulawesi", kemiskinan: { 2020: 11.74, 2021: 11.43, 2022: 11.33, 2023: 11.17, 2024: 11.10 }, pengangguran: { 2020: 4.06, 2021: 4.06, 2022: 3.71, 2023: 3.62, 2024: 3.64 }, ipm: { 2020: 71.45, 2021: 71.66, 2022: 72.23, 2023: 72.92, 2024: 73.63 } },
  { provinsi: "Gorontalo", kawasan: "Sulawesi", kemiskinan: { 2020: 15.59, 2021: 15.22, 2022: 15.40, 2023: 15.21, 2024: 15.02 }, pengangguran: { 2020: 4.28, 2021: 4.28, 2022: 4.05, 2023: 3.90, 2024: 3.99 }, ipm: { 2020: 68.68, 2021: 69.00, 2022: 69.81, 2023: 70.52, 2024: 71.17 } },
  { provinsi: "Sulawesi Barat", kawasan: "Sulawesi", kemiskinan: { 2020: 11.22, 2021: 11.08, 2022: 11.68, 2023: 10.96, 2024: 10.97 }, pengangguran: { 2020: 3.16, 2021: 3.16, 2022: 2.86, 2023: 2.59, 2024: 2.67 }, ipm: { 2020: 65.73, 2021: 65.95, 2022: 66.36, 2023: 67.08, 2024: 67.75 } },

  // MALUKU & PAPUA
  { provinsi: "Maluku", kawasan: "Maluku & Papua", kemiskinan: { 2020: 18.15, 2021: 17.99, 2022: 16.23, 2023: 16.42, 2024: 18.02 }, pengangguran: { 2020: 7.57, 2021: 6.73, 2022: 6.11, 2023: 6.22, 2024: 6.37 }, ipm: { 2020: 69.49, 2021: 69.71, 2022: 70.22, 2023: 71.06, 2024: 71.68 } },
  { provinsi: "Maluku Utara", kawasan: "Maluku & Papua", kemiskinan: { 2020: 6.97, 2021: 6.89, 2022: 6.32, 2023: 6.35, 2024: 6.23 }, pengangguran: { 2020: 7.95, 2021: 5.76, 2022: 5.32, 2023: 4.84, 2024: 4.71 }, ipm: { 2020: 68.49, 2021: 68.76, 2022: 69.47, 2023: 70.27, 2024: 71.06 } },
  { provinsi: "Papua Barat", kawasan: "Maluku & Papua", kemiskinan: { 2020: 22.30, 2021: 21.84, 2022: 21.70, 2023: 20.49, 2024: 20.55 }, pengangguran: { 2020: 5.96, 2021: 6.21, 2022: 5.44, 2023: 5.31, 2024: 5.61 }, ipm: { 2020: 64.70, 2021: 64.98, 2022: 65.89, 2023: 66.36, 2024: 67.04 } },
  { provinsi: "Papua", kawasan: "Maluku & Papua", kemiskinan: { 2020: 26.64, 2021: 26.86, 2022: 26.03, 2023: 26.03, 2024: 25.41 }, pengangguran: { 2020: 3.44, 2021: 3.44, 2022: 3.17, 2023: 3.05, 2024: 3.27 }, ipm: { 2020: 60.44, 2021: 61.16, 2022: 61.57, 2023: 62.25, 2024: 63.07 } },
];

export const nationalTrend = {
  kemiskinan: { 2020: 10.86, 2021: 10.14, 2022: 9.71, 2023: 9.36, 2024: 9.46 },
  pengangguran: { 2020: 6.86, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.97 },
  ipm: { 2020: 71.94, 2021: 72.29, 2022: 72.91, 2023: 73.55, 2024: 74.05 },
};

export function getKawasanAverage(kawasan: string, metric: "kemiskinan" | "pengangguran" | "ipm", year: number): number {
  const filtered = provinsiData.filter(p => p.kawasan === kawasan);
  const values = filtered.map(p => p[metric][year]).filter(v => v !== undefined);
  return values.length ? +(values.reduce((a, b) => a + b, 0) / values.length).toFixed(2) : 0;
}

export function getAllKawasan(): string[] {
  return [...new Set(provinsiData.map(p => p.kawasan))];
}

export function getProvinsiByKawasan(kawasan: string): ProvinsiData[] {
  return provinsiData.filter(p => p.kawasan === kawasan);
}

export function getTopProvinsi(metric: "kemiskinan" | "pengangguran", year: number, top = 10): ProvinsiData[] {
  return [...provinsiData]
    .sort((a, b) => b[metric][year] - a[metric][year])
    .slice(0, top);
}

export function getNationalTrendData() {
  return YEARS.map(year => ({
    year,
    kemiskinan: nationalTrend.kemiskinan[year],
    pengangguran: nationalTrend.pengangguran[year],
    ipm: nationalTrend.ipm[year],
  }));
}

export function getHeatmapData() {
  const kawasanList = getAllKawasan();
  return kawasanList.map(kawasan => {
    const row: Record<string, string | number> = { kawasan };
    YEARS.forEach(year => {
      row[year] = getKawasanAverage(kawasan, "kemiskinan", year);
    });
    return row;
  });
}

export function getScatterData() {
  return provinsiData.map(p => ({
    provinsi: p.provinsi,
    kawasan: p.kawasan,
    kemiskinan: +Object.values(p.kemiskinan).reduce((a, b) => a + b, 0) / YEARS.length,
    pengangguran: +Object.values(p.pengangguran).reduce((a, b) => a + b, 0) / YEARS.length,
    ipm: +Object.values(p.ipm).reduce((a, b) => a + b, 0) / YEARS.length,
  })).map(d => ({
    ...d,
    kemiskinan: +d.kemiskinan.toFixed(2),
    pengangguran: +d.pengangguran.toFixed(2),
    ipm: +d.ipm.toFixed(2),
  }));
}

export function getRegionalBarData() {
  return YEARS.map(year => {
    const row: Record<string, string | number> = { year };
    getAllKawasan().forEach(kawasan => {
      row[kawasan] = getKawasanAverage(kawasan, "kemiskinan", year);
    });
    return row;
  });
}

export function getKPISummary(year: number) {
  const values = provinsiData.map(p => p.kemiskinan[year]);
  const poverty = +(values.reduce((a, b) => a + b, 0) / values.length).toFixed(2);

  const unemp = provinsiData.map(p => p.pengangguran[year]);
  const unemployment = +(unemp.reduce((a, b) => a + b, 0) / unemp.length).toFixed(2);

  const ipmVals = provinsiData.map(p => p.ipm[year]);
  const ipm = +(ipmVals.reduce((a, b) => a + b, 0) / ipmVals.length).toFixed(2);

  const poorest = [...provinsiData].sort((a, b) => b.kemiskinan[year] - a.kemiskinan[year])[0];
  const lowestUnemployment = [...provinsiData].sort((a, b) => a.pengangguran[year] - b.pengangguran[year])[0];

  const prevYear = year - 1 in nationalTrend.kemiskinan ? year - 1 : year;
  const povertyTrend = +(poverty - nationalTrend.kemiskinan[prevYear as Year]).toFixed(2);

  return { poverty, unemployment, ipm, poorest, lowestUnemployment, povertyTrend };
}
