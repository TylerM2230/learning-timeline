"use client";

import { memo, type ReactNode } from "react";
import { Handle, Position } from "@xyflow/react";
import { cn } from "@/lib/utils";

interface BaseCardProps {
  children: ReactNode;
  className?: string;
  variant?: "light" | "dark" | "yellow" | "green" | "pink";
  selected?: boolean;
}

export const BaseCard = memo(function BaseCard({
  children,
  className,
  variant = "light",
  selected = false,
}: BaseCardProps) {
  const variantStyles = {
    light: "bg-white/90 text-slate-800",
    dark: "bg-slate-800/95 text-white",
    yellow: "bg-yellow-50/90 text-slate-800",
    green: "bg-green-50/90 text-slate-800",
    pink: "bg-pink-50/90 text-slate-800",
  };

  return (
    <div
      className={cn(
        "relative rounded-2xl backdrop-blur-xl border border-white/30 shadow-glass-lg transition-all duration-200",
        "min-w-[280px] max-w-[320px]",
        variantStyles[variant],
        selected && "ring-2 ring-indigo-500 ring-offset-2",
        className
      )}
    >
      {/* Connection handles */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-slate-300 !border-2 !border-white hover:!bg-indigo-400 transition-colors"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-slate-300 !border-2 !border-white hover:!bg-indigo-400 transition-colors"
      />
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        className="!w-3 !h-3 !bg-slate-300 !border-2 !border-white hover:!bg-indigo-400 transition-colors"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        className="!w-3 !h-3 !bg-slate-300 !border-2 !border-white hover:!bg-indigo-400 transition-colors"
      />

      {children}
    </div>
  );
});
