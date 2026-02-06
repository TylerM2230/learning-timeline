import { create } from "zustand";
import type { LearningEvent } from "@/types";

interface UIStore {
  // Panel visibility
  isRightPanelOpen: boolean;
  isLeftSidebarOpen: boolean;

  // Modal states
  isAddCardModalOpen: boolean;
  editingCardId: string | null;

  // Events for right panel (demo data)
  events: LearningEvent[];

  // Stats
  stats: {
    total: number;
    completed: number;
    upcoming: number;
  };

  // Actions
  toggleRightPanel: () => void;
  toggleLeftSidebar: () => void;
  openAddCardModal: () => void;
  closeAddCardModal: () => void;
  setEditingCardId: (id: string | null) => void;
  setEvents: (events: LearningEvent[]) => void;
  updateStats: (stats: { total: number; completed: number; upcoming: number }) => void;
}

// Demo events
const demoEvents: LearningEvent[] = [
  {
    id: "1",
    type: "webinar",
    title: "Understanding medical research",
    description: "Critical appraisal skills and applying evidence-based guidelines in practice",
    date: new Date(Date.now() + 86400000), // Tomorrow
    time: "12:30",
  },
  {
    id: "2",
    type: "lesson",
    title: "Healthcare delivery systems",
    description: "Overview of healthcare delivery systems, health policy, and their impact on patient care.",
    date: new Date(Date.now() + 172800000), // Day after
  },
  {
    id: "3",
    type: "task",
    title: "Global health examination",
    description: "Examination of major global health issues, including infectious diseases and healthcare disparities.",
    date: new Date(Date.now() + 259200000), // 3 days
  },
  {
    id: "4",
    type: "task",
    title: "Teamwork importance",
    description: "Importance of teamwork and communication among healthcare professionals for optimal patient outcomes.",
    date: new Date(Date.now() + 345600000), // 4 days
  },
];

export const useUIStore = create<UIStore>((set) => ({
  isRightPanelOpen: true,
  isLeftSidebarOpen: true,
  isAddCardModalOpen: false,
  editingCardId: null,
  events: demoEvents,
  stats: {
    total: 26,
    completed: 2,
    upcoming: 23,
  },

  toggleRightPanel: () =>
    set((state) => ({ isRightPanelOpen: !state.isRightPanelOpen })),

  toggleLeftSidebar: () =>
    set((state) => ({ isLeftSidebarOpen: !state.isLeftSidebarOpen })),

  openAddCardModal: () => set({ isAddCardModalOpen: true }),

  closeAddCardModal: () => set({ isAddCardModalOpen: false }),

  setEditingCardId: (id) => set({ editingCardId: id }),

  setEvents: (events) => set({ events }),

  updateStats: (stats) => set({ stats }),
}));
