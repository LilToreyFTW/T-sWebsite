import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05070a",
        "ink-soft": "#0a0f16",
        panel: "#101720",
        "panel-soft": "#14202b",
        line: "#24313e",
        silver: "#d9e2ec",
        muted: "#9aa8b5",
        electric: "#38bdf8",
        volt: "#9cff6e",
        violet: "#a78bfa",
        amber: "#fbbf24"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(56, 189, 248, 0.22), 0 18px 60px rgba(0, 0, 0, 0.35)",
        "glow-green": "0 0 0 1px rgba(156, 255, 110, 0.2), 0 18px 60px rgba(0, 0, 0, 0.32)"
      },
      backgroundImage: {
        "steel-grid":
          "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "premium-line":
          "linear-gradient(135deg, rgba(56,189,248,0.16), rgba(156,255,110,0.1), rgba(251,191,36,0.08))"
      }
    }
  },
  plugins: []
};

export default config;
