"use client";

import { useUIStore } from "@/store/uiStore";
import { cn } from "@/lib/utils";

export function StatsDisplay() {
  const { stats } = useUIStore();

  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-30">
      <div className="flex items-center gap-3">
        <StatBox value={stats.total} label="Total" variant="default" />
        <StatBox value={stats.completed} label="Completed" variant="success" />
        <StatBox value={stats.upcoming} label="Upcoming" variant="muted" />
      </div>
    </div>
  );
}

function StatBox({
  value,
  label,
  variant,
}: {
  value: number;
  label: string;
  variant: "default" | "success" | "muted";
}) {
  const variantStyles = {
    default: "bg-white/80 text-slate-800",
    success: "bg-green-50/90 text-green-700",
    muted: "bg-slate-50/80 text-slate-500",
  };

  return (
    <div
      className={cn(
        "glass rounded-xl px-4 py-2 flex items-center gap-3",
        variantStyles[variant]
      )}
    >
      <span className="text-2xl font-bold">{value}</span>
      <span className="text-sm opacity-70">{label}</span>
    </div>
  );
}
