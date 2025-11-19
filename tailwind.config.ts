import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        retro: {
          black: '#0a0a0a',
          dark: '#1a1a2e',
          purple: '#16213e',
          blue: '#0f3460',
          pink: '#e94560',
          cyan: '#00fff5',
          yellow: '#ffd700',
          green: '#39ff14',
          orange: '#ff6b35',
        }
      },
      fontFamily: {
        pixel: ['Press Start 2P', 'cursive'],
        mono: ['VT323', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'pulse-fast': 'pulse 0.5s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'glitch': 'glitch 0.3s ease-in-out infinite',
        'coin-insert': 'coinInsert 0.5s ease-out',
        'card-accepted': 'cardAccepted 1s ease-out',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        coinInsert: {
          '0%': { transform: 'translateY(-100px)', opacity: '0' },
          '50%': { transform: 'translateY(10px)', opacity: '1' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        cardAccepted: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      boxShadow: {
        'retro': '4px 4px 0px 0px rgba(0, 255, 245, 0.5)',
        'retro-pink': '4px 4px 0px 0px rgba(233, 69, 96, 0.5)',
        'retro-glow': '0 0 20px rgba(0, 255, 245, 0.5)',
      },
    },
  },
  plugins: [],
}
export default config
