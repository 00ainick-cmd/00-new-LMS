import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        phosphor: {
          green: '#33ff33',
          dark: '#0a1a0a',
          glow: '#00ff00',
        },
        terminal: {
          bg: '#0c0c0c',
          text: '#33ff33',
          dim: '#1a3a1a',
        },
      },
      fontFamily: {
        mono: ['Courier New', 'monospace'],
        terminal: ['VT323', 'Courier New', 'monospace'],
      },
      animation: {
        'scanline': 'scanline 8s linear infinite',
        'flicker': 'flicker 0.15s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.98' },
        },
        glow: {
          '0%': { textShadow: '0 0 10px #33ff33, 0 0 20px #33ff33' },
          '100%': { textShadow: '0 0 20px #33ff33, 0 0 30px #33ff33, 0 0 40px #33ff33' },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
