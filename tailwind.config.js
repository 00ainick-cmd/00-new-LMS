/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Retro dark theme colors
        'retro-dark': '#0d1117',
        'retro-darker': '#010409',
        'retro-gray': '#161b22',
        'retro-border': '#30363d',
        'retro-text': '#c9d1d9',
        'retro-text-secondary': '#8b949e',
        'retro-accent': '#58a6ff',
        'retro-green': '#3fb950',
        'retro-red': '#f85149',
        'retro-yellow': '#d29922',
        'retro-purple': '#a371f7',
        'retro-pink': '#db61a2',
        'retro-cyan': '#39c5cf',
        'retro-orange': '#f0883e',
      },
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'cursive'],
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pixel-bounce': 'pixelBounce 0.5s ease-in-out infinite',
        'retro-glow': 'retroGlow 2s ease-in-out infinite alternate',
        'typing-dots': 'typingDots 1.4s infinite ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        pixelBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        retroGlow: {
          '0%': { boxShadow: '0 0 5px #58a6ff, 0 0 10px #58a6ff' },
          '100%': { boxShadow: '0 0 10px #58a6ff, 0 0 20px #58a6ff, 0 0 30px #58a6ff' },
        },
        typingDots: {
          '0%, 80%, 100%': { transform: 'scale(0)' },
          '40%': { transform: 'scale(1)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      boxShadow: {
        'retro': '4px 4px 0px 0px rgba(88, 166, 255, 0.3)',
        'retro-lg': '6px 6px 0px 0px rgba(88, 166, 255, 0.3)',
      },
    },
  },
  plugins: [],
}
