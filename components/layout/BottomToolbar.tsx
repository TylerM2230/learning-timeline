"use client";

import { useCanvasStore } from "@/store/canvasStore";
import { cn } from "@/lib/utils";
import type { CardType } from "@/types";

export function BottomToolbar() {
  const { addCard, viewport } = useCanvasStore();

  const handleAddCard = (type: CardType) => {
    // Add card at center of current viewport
    const position = {
      x: -viewport.x / viewport.zoom + 400,
      y: -viewport.y / viewport.zoom + 300,
    };
    addCard(type, position);
  };

  const tools = [
    { type: "reading" as CardType, color: "bg-red-400 hover:bg-red-500", icon: "📖", label: "Reading" },
    { type: "video" as CardType, color: "bg-amber-400 hover:bg-amber-500", icon: "🎬", label: "Video" },
    { type: "research" as CardType, color: "bg-purple-400 hover:bg-purple-500", icon: "🔍", label: "Research" },
    { type: "task" as CardType, color: "bg-teal-400 hover:bg-teal-500", icon: "✅", label: "Task" },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="glass rounded-full px-3 py-2 flex items-center gap-2">
        {tools.map((tool) => (
          <button
            key={tool.type}
            onClick={() => handleAddCard(tool.type)}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center text-white text-lg transition-all hover:scale-110 shadow-md",
              tool.color
            )}
            title={`Add ${tool.label}`}
          >
            {tool.icon}
          </button>
        ))}

        {/* Divider */}
        <div className="w-px h-6 bg-slate-200/50 mx-1" />

        {/* Additional tools */}
        <button
          className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-200 hover:bg-slate-300 text-slate-600 transition-all hover:scale-110"
          title="Add connection"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </button>

        <button
          className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-200 hover:bg-slate-300 text-slate-600 transition-all hover:scale-110"
          title="Add note"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
