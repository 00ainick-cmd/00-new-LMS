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
        // Dark theme base colors
        arcade: {
          bg: "#0a0a0a",
          card: "#1a1a1a",
          "card-hover": "#252525",
          border: "#2a2a2a",
        },
        // Neon accent colors
        neon: {
          cyan: "#00ffff",
          magenta: "#ff00ff",
          yellow: "#ffff00",
          green: "#00ff00",
          red: "#ff0000",
          orange: "#ff8800",
        },
      },
      fontFamily: {
        arcade: ["'Press Start 2P'", "monospace"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        neon: "0 0 5px theme('colors.neon.cyan'), 0 0 20px theme('colors.neon.cyan')",
        "neon-magenta":
          "0 0 5px theme('colors.neon.magenta'), 0 0 20px theme('colors.neon.magenta')",
        "neon-yellow":
          "0 0 5px theme('colors.neon.yellow'), 0 0 20px theme('colors.neon.yellow')",
        "neon-green":
          "0 0 5px theme('colors.neon.green'), 0 0 20px theme('colors.neon.green')",
      },
      animation: {
        "pulse-neon": "pulse-neon 2s ease-in-out infinite",
        "glow-text": "glow-text 2s ease-in-out infinite alternate",
        scanline: "scanline 8s linear infinite",
        flicker: "flicker 0.15s infinite",
        "slide-in": "slide-in 0.3s ease-out",
        "combo-pulse": "combo-pulse 0.5s ease-out",
      },
      keyframes: {
        "pulse-neon": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        "glow-text": {
          "0%": { textShadow: "0 0 10px currentColor" },
          "100%": { textShadow: "0 0 20px currentColor, 0 0 30px currentColor" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        "slide-in": {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "combo-pulse": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
          "100%": { transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
