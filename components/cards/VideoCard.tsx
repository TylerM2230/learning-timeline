"use client";

import { memo } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseCard } from "./BaseCard";
import { cn, formatDuration } from "@/lib/utils";
import type { CardNodeData } from "@/types";

export const VideoCard = memo(function VideoCard({
  data,
  selected,
}: NodeProps<CardNodeData>) {
  const { card } = data;
  const { cardData } = card;
  const progress =
    cardData.duration && cardData.watchedDuration
      ? (cardData.watchedDuration / cardData.duration) * 100
      : 0;

  return (
    <BaseCard variant="dark" selected={selected}>
      <div className="p-4">
        {/* Header with emoji and title */}
        <div className="flex items-start justify-between mb-3">
          <div>
            {cardData.emoji && (
              <span className="text-2xl mb-2 block">{cardData.emoji}</span>
            )}
            <h3 className="font-semibold text-lg text-white leading-tight">
              {cardData.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        {cardData.description && (
          <p className="text-slate-300 text-sm mb-4 line-clamp-2">
            {cardData.description}
          </p>
        )}

        {/* Video player placeholder */}
        <div className="relative bg-slate-900/50 rounded-xl h-32 flex items-center justify-center mb-3 overflow-hidden">
          {/* Play button */}
          <button className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors nodrag">
            <svg
              className="w-5 h-5 text-white ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>

          {/* Progress overlay */}
          {cardData.status === "in_progress" && (
            <div className="absolute bottom-2 left-2 right-2">
              <div className="flex items-center gap-2 text-xs text-white/80">
                <span className="bg-red-500 w-2 h-2 rounded-full animate-pulse" />
                <span>
                  Watching {formatDuration(cardData.watchedDuration || 0)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Duration */}
        {cardData.duration && (
          <div className="mt-2 text-xs text-slate-400 text-right">
            {formatDuration(cardData.watchedDuration || 0)} /{" "}
            {formatDuration(cardData.duration)}
          </div>
        )}
      </div>
    </BaseCard>
  );
});
