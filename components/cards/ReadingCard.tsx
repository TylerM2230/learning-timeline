"use client";

import { memo } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseCard } from "./BaseCard";
import { cn } from "@/lib/utils";
import type { CardNodeData } from "@/types";

export const ReadingCard = memo(function ReadingCard({
  data,
  selected,
}: NodeProps<CardNodeData>) {
  const { card } = data;
  const { cardData } = card;

  const statusConfig = {
    not_started: {
      label: "Upcoming",
      icon: "⏳",
      className: "bg-slate-100 text-slate-600",
    },
    in_progress: {
      label: "In Progress",
      icon: "📖",
      className: "bg-amber-100 text-amber-700",
    },
    completed: {
      label: "Completed",
      icon: "✅",
      className: "bg-green-100 text-green-700",
    },
  };

  const status = statusConfig[cardData.status];

  return (
    <BaseCard variant="light" selected={selected}>
      <div className="p-4">
        {/* Header with emoji and counter */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            {cardData.emoji && <span className="text-2xl">{cardData.emoji}</span>}
          </div>
          {cardData.estimatedTime && (
            <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
              {cardData.estimatedTime} min
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-semibold text-lg text-slate-800 leading-tight mb-2">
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
            <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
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
