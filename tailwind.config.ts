import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07080c",
          900: "#0c0e14",
          800: "#141824",
          700: "#1c2233",
          600: "#2a3348",
        },
        accent: {
          DEFAULT: "#22d3ee",
          dim: "#0891b2",
          glow: "#67e8f9",
        },
        violet: {
          brand: "#8b5cf6",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-plus-jakarta)",
          "var(--font-noto)",
          "ui-sans-serif",
          "system-ui",
        ],
        serif: ["var(--font-source-serif)", "ui-serif", "Georgia", "serif"],
        resume: [
          "var(--font-source-serif)",
          "var(--font-noto)",
          "Georgia",
          "serif",
        ],
      },
      boxShadow: {
        paper: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
        glow: "0 0 40px rgba(34, 211, 238, 0.18)",
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
