"use client";

import { memo } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseCard } from "./BaseCard";
import { cn, formatDate } from "@/lib/utils";
import type { CardNodeData } from "@/types";

export const TaskCard = memo(function TaskCard({
  data,
  selected,
}: NodeProps<CardNodeData>) {
  const { card } = data;
  const { cardData } = card;

  const statusConfig = {
    not_started: {
      label: "Todo",
      icon: "📋",
      className: "bg-slate-100 text-slate-600",
    },
    in_progress: {
      label: "Working",
      icon: "⚡",
      className: "bg-blue-100 text-blue-700",
    },
    completed: {
      label: "Done",
      icon: "✅",
      className: "bg-green-100 text-green-700",
    },
  };

  const status = statusConfig[cardData.status];

  return (
    <BaseCard variant="green" selected={selected}>
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            {cardData.emoji && <span className="text-2xl">{cardData.emoji}</span>}
          </div>
          {cardData.dueDate && (
            <span className="text-xs text-slate-500 bg-white/70 px-2 py-1 rounded-full">
              📅 {formatDate(new Date(cardData.dueDate))}
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          className={cn(
            "font-semibold text-lg leading-tight mb-2",
            cardData.status === "completed"
              ? "text-slate-400 line-through"
              : "text-slate-800"
          )}
        >
          {cardData.title}
        </h3>

        {/* Description */}
        {cardData.description && (
          <p className="text-slate-500 text-sm mb-4 line-clamp-2">
            {cardData.description}
          </p>
        )}

        {/* Status badge and actions */}
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium",
              status.className
            )}
          >
            <span>{status.icon}</span>
            {status.label}
          </span>

          {/* Action buttons */}
          <div className="flex items-center gap-1 nodrag">
            <button className="p-1.5 hover:bg-green-100 rounded-lg transition-colors">
              <svg
                className="w-4 h-4 text-slate-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="6" cy="12" r="1.5" />
                <circle cx="18" cy="12" r="1.5" />
              </svg>
            </button>
            <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
              <svg
                className="w-4 h-4 text-slate-400 hover:text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            {cardData.status !== "completed" && (
              <button className="p-1.5 hover:bg-green-50 rounded-lg transition-colors">
                <svg
                  className="w-4 h-4 text-slate-400 hover:text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </BaseCard>
  );
});
