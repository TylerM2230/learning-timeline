"use client";

import { useUIStore } from "@/store/uiStore";
import { cn, formatDate } from "@/lib/utils";
import type { EventType } from "@/types";

export function RightPanel() {
  const { events, isRightPanelOpen } = useUIStore();

  if (!isRightPanelOpen) return null;

  return (
    <div className="fixed right-4 top-24 bottom-24 w-80 z-40">
      <div className="glass rounded-2xl h-full p-4 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            My Events <span>👋</span>
          </h2>
        </div>

        {/* Events List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
}

function EventCard({ event }: { event: { id: string; type: EventType; title: string; description: string; date: Date; time?: string } }) {
  const typeConfig: Record<EventType, { label: string; icon: string; className: string }> = {
    webinar: {
      label: "Webinar",
      icon: "🎥",
      className: "bg-pink-100 text-pink-700",
    },
    lesson: {
      label: "Lesson",
      icon: "📚",
      className: "bg-purple-100 text-purple-700",
    },
    task: {
      label: "Task",
      icon: "✅",
      className: "bg-green-100 text-green-700",
    },
  };

  const config = typeConfig[event.type];
  const dateStr = formatDate(new Date(event.date));
  const dayName = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(new Date(event.date));
  const dayNum = new Date(event.date).getDate().toString().padStart(2, "0");
  const month = new Intl.DateTimeFormat("en-US", { month: "2-digit" }).format(new Date(event.date));

  return (
    <div className="bg-white/60 rounded-xl p-3 hover:bg-white/80 transition-colors">
      {/* Header with badge and date */}
      <div className="flex items-center justify-between mb-2">
        <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium", config.className)}>
          {config.icon} {config.label}
        </span>
        <span className="text-xs text-slate-400">
          {dayName}, {dayNum}.{month}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
        {event.description}
      </p>

      {/* Time if available */}
      {event.time && (
        <div className="mt-2 flex items-center gap-1 text-xs text-slate-400">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Start at {event.time}
        </div>
      )}
    </div>
  );
}
