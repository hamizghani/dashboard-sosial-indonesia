"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  trend?: number;
  variant?: "default" | "danger" | "success" | "warning";
  icon?: React.ReactNode;
  animate?: boolean;
}

const VARIANT_STYLES = {
  default: {
    border: "border-l-[#1C4587]",
    value: "text-[#1C4587]",
    badge: "bg-blue-50 text-[#1C4587]",
  },
  danger: {
    border: "border-l-[#E84646]",
    value: "text-[#E84646]",
    badge: "bg-red-50 text-[#E84646]",
  },
  success: {
    border: "border-l-[#2E7D32]",
    value: "text-[#2E7D32]",
    badge: "bg-green-50 text-[#2E7D32]",
  },
  warning: {
    border: "border-l-[#F57C00]",
    value: "text-[#F57C00]",
    badge: "bg-orange-50 text-[#F57C00]",
  },
};

export default function KPICard({
  label,
  value,
  subtitle,
  trend,
  variant = "default",
  icon,
  animate = true,
}: KPICardProps) {
  const styles = VARIANT_STYLES[variant];

  const trendIcon =
    trend === undefined ? null : trend < 0 ? (
      <TrendingDown size={14} className="text-green-600" />
    ) : trend > 0 ? (
      <TrendingUp size={14} className="text-red-500" />
    ) : (
      <Minus size={14} className="text-slate-400" />
    );

  const trendColor =
    trend === undefined
      ? ""
      : trend < 0
      ? "text-green-600"
      : trend > 0
      ? "text-red-500"
      : "text-slate-400";

  return (
    <div
      className={`
        bg-white rounded-xl shadow-sm border-l-4 p-5 flex-1 min-w-[160px]
        transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-default
        ${styles.border}
        ${animate ? "animate-fade-in" : ""}
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 leading-tight">
            {label}
          </span>
          <span className={`text-2xl font-bold leading-tight mt-1 truncate ${styles.value}`}>
            {value}
          </span>
          {subtitle && (
            <span className="text-[11px] text-slate-400 mt-0.5 leading-tight">{subtitle}</span>
          )}
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-1 text-[11px] font-medium ${trendColor}`}>
              {trendIcon}
              <span>
                {Math.abs(trend).toFixed(2)}pp vs tahun lalu
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div className={`ml-3 p-2 rounded-lg flex-shrink-0 ${styles.badge}`}>{icon}</div>
        )}
      </div>
    </div>
  );
}
