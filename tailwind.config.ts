import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050508",
        surface: "#0a0a12",
        "surface-2": "#0f0f1a",
        purple: {
          neon: "#a855f7",
          glow: "#7c3aed",
          soft: "#c084fc",
          dim: "#3b0764",
        },
        red: {
          accent: "#dc2626",
          glow: "#ef4444",
          dim: "#450a0a",
        },
        white: "#ffffff",
        "white-dim": "rgba(255,255,255,0.7)",
        "white-ghost": "rgba(255,255,255,0.05)",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        heading: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'Space Mono'", "monospace"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "text-reveal": "textReveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "gradient-shift": "gradientShift 8s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        textReveal: {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(rgba(168,85,247,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.03) 1px, transparent 1px)",
        "purple-glow": "radial-gradient(ellipse at center, rgba(168,85,247,0.15) 0%, transparent 70%)",
        "red-glow": "radial-gradient(ellipse at center, rgba(220,38,38,0.15) 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid": "60px 60px",
      },
      boxShadow: {
        "purple-glow": "0 0 30px rgba(168,85,247,0.3), 0 0 60px rgba(168,85,247,0.1)",
        "red-glow": "0 0 30px rgba(220,38,38,0.3), 0 0 60px rgba(220,38,38,0.1)",
        "glass": "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
