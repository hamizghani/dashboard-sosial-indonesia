"use client";

import { getAllKawasan, getKawasanAverage, KAWASAN_COLORS, YEARS } from "@/data/socialData";

export default function HeatmapChart() {
  const kawasanList = getAllKawasan();

  // Get all values for color scaling
  const allValues: number[] = [];
  kawasanList.forEach(k => YEARS.forEach(y => allValues.push(getKawasanAverage(k, "kemiskinan", y))));
  const minVal = Math.min(...allValues);
  const maxVal = Math.max(...allValues);

  const getColor = (value: number) => {
    const t = (value - minVal) / (maxVal - minVal);
    // Green (low) → Yellow → Red (high)
    if (t < 0.25) {
      const r = Math.round(26 + (166 - 26) * (t / 0.25));
      const g = Math.round(152 + (217 - 152) * (t / 0.25));
      const b = Math.round(80 + (106 - 80) * (t / 0.25));
      return `rgb(${r},${g},${b})`;
    } else if (t < 0.5) {
      const tt = (t - 0.25) / 0.25;
      const r = Math.round(166 + (254 - 166) * tt);
      const g = Math.round(217 + (224 - 217) * tt);
      const b = Math.round(106 + (139 - 106) * tt);
      return `rgb(${r},${g},${b})`;
    } else if (t < 0.75) {
      const tt = (t - 0.5) / 0.25;
      const r = Math.round(254 + (244 - 254) * tt);
      const g = Math.round(224 + (109 - 224) * tt);
      const b = Math.round(139 + (67 - 139) * tt);
      return `rgb(${r},${g},${b})`;
    } else {
      const tt = (t - 0.75) / 0.25;
      const r = Math.round(244 + (165 - 244) * tt);
      const g = Math.round(109 + (0 - 109) * tt);
      const b = Math.round(67 + (38 - 67) * tt);
      return `rgb(${r},${g},${b})`;
    }
  };

  const getTextColor = (value: number) => {
    const t = (value - minVal) / (maxVal - minVal);
    return t > 0.5 ? "text-white" : "text-slate-800";
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-separate border-spacing-1">
        <thead>
          <tr>
            <th className="text-left text-slate-500 font-semibold pb-2 pr-3 whitespace-nowrap" style={{ minWidth: "150px" }}>
              Kawasan
            </th>
            {YEARS.map(year => (
              <th key={year} className="text-center text-slate-500 font-semibold pb-2" style={{ minWidth: "72px" }}>
                {year}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {kawasanList.map(kawasan => (
            <tr key={kawasan}>
              <td className="pr-3 py-0.5">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ background: KAWASAN_COLORS[kawasan] }}
                  />
                  <span className="text-slate-700 font-medium whitespace-nowrap text-[11px]">{kawasan}</span>
                </div>
              </td>
              {YEARS.map(year => {
                const value = getKawasanAverage(kawasan, "kemiskinan", year);
                const color = getColor(value);
                return (
                  <td key={year} className="text-center py-0.5">
                    <div
                      className={`rounded-lg py-2.5 px-2 font-bold transition-all hover:scale-105 cursor-default ${getTextColor(value)}`}
                      style={{ background: color }}
                      title={`${kawasan} ${year}: ${value}%`}
                    >
                      {value.toFixed(1)}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-4">
        <span className="text-[10px] text-slate-400">Rendah</span>
        <div
          className="h-3 rounded-full flex-1"
          style={{
            background: "linear-gradient(to right, rgb(26,152,80), rgb(166,217,106), rgb(254,224,139), rgb(244,109,67), rgb(165,0,38))",
          }}
        />
        <span className="text-[10px] text-slate-400">Tinggi</span>
        <span className="text-[10px] text-slate-400 ml-2">(%)</span>
      </div>
    </div>
  );
}
