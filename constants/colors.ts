export const colors = {
  // Background
  bgGradientFrom: "#e0f7fa",
  bgGradientTo: "#e8f5e9",

  // Card backgrounds
  cardLight: "rgba(255, 255, 255, 0.85)",
  cardDark: "#1e293b",

  // Pastel accents
  pastel: {
    pink: "#fce4ec",
    yellow: "#fff9c4",
    green: "#c8e6c9",
    mint: "#b2dfdb",
    purple: "#e1bee7",
  },

  // Toolbar buttons
  toolbar: {
    red: "#ef5350",
    gold: "#ffc107",
    purple: "#ab47bc",
    teal: "#26a69a",
    orange: "#ff7043",
  },

  // Status badges
  badge: {
    webinar: "#f8bbd0",
    lesson: "#ce93d8",
    task: "#a5d6a7",
  },
} as const;

export const cardTypeColors: Record<string, string> = {
  video: colors.cardDark,
  reading: colors.cardLight,
  research: colors.pastel.yellow,
  task: colors.pastel.green,
};

export const statusColors: Record<string, string> = {
  not_started: "#94a3b8",
  in_progress: "#fbbf24",
  completed: "#22c55e",
};
