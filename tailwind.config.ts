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
        arcade: {
          cyan: "#00ffff",
          magenta: "#ff00ff",
          yellow: "#ffff00",
          dark: "#0a0a0f",
          darker: "#050508",
        },
      },
      fontFamily: {
        arcade: ['"Press Start 2P"', "cursive"],
        sans: ["Inter", "sans-serif"],
      },
      animation: {
        "arcade-pulse": "arcade-pulse 2s ease-in-out infinite",
        "arcade-glow": "arcade-glow 1.5s ease-in-out infinite alternate",
        "button-press": "button-press 0.1s ease-in-out",
      },
      keyframes: {
        "arcade-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "arcade-glow": {
          "0%": { boxShadow: "0 0 5px currentColor, 0 0 10px currentColor" },
          "100%": { boxShadow: "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor" },
        },
        "button-press": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.95)" },
          "100%": { transform: "scale(1)" },
        },
      },
      boxShadow: {
        "arcade-cyan": "0 0 10px #00ffff, 0 0 20px #00ffff",
        "arcade-magenta": "0 0 10px #ff00ff, 0 0 20px #ff00ff",
        "arcade-yellow": "0 0 10px #ffff00, 0 0 20px #ffff00",
      },
    },
  },
  plugins: [],
};

export default config;
