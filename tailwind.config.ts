import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background gradient
        canvas: {
          from: "#e0f7fa",
          to: "#e8f5e9",
        },
        // Card backgrounds
        card: {
          light: "rgba(255, 255, 255, 0.85)",
          dark: "#1e293b",
        },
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
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glass: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)",
        "glass-lg": "0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
