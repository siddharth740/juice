import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "hsl(210, 15%, 6%)",
          card: "rgba(18, 22, 25, 0.7)",
          border: "rgba(255, 255, 255, 0.08)",
          glow: "rgba(234, 179, 8, 0.05)",
        },
        neon: {
          yellow: "hsl(54, 100%, 50%)",
          yellowHover: "hsl(54, 100%, 43%)",
          green: "hsl(142, 80%, 45%)",
          cyan: "hsl(180, 100%, 50%)",
        },
        gold: {
          light: "hsl(45, 60%, 75%)",
          DEFAULT: "hsl(45, 60%, 60%)",
          dark: "hsl(45, 60%, 40%)",
        }
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scanner-line": "scan 3s linear infinite",
        "float": "float 4s ease-in-out infinite",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        }
      },
      boxShadow: {
        "neon-glow": "0 0 20px rgba(234, 179, 8, 0.2)",
        "neon-glow-green": "0 0 20px rgba(34, 197, 94, 0.2)",
        "glass-inset": "inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
