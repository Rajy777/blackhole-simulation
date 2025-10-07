/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          black: '#0a0a0a',
          purple: '#1a1a2e',
          blue: '#16213e',
          cyan: '#0f4c75',
          accent: '#3282b8',
          gold: '#ffe066',
          pink: '#ff6b6b',
          silver: '#c7d2fe'
        },
        primary: '#45B7D1',
        secondary: '#96CEB4',
        accent: '#FECA57',
        warning: '#FF6B6B',
      },
      backgroundImage: {
        'cosmic-gradient': 'radial-gradient(ellipse at center, #1a1a2e 0%, #16213e 35%, #0f4c75 100%)',
        'space-gradient': 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'rotate-slow': 'rotate-slow 20s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 20px #45B7D1' },
          'to': { boxShadow: '0 0 30px #45B7D1, 0 0 40px #45B7D1' },
        },
        'rotate-slow': {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        }
      },
      fontFamily: {
        'cosmic': ['Orbitron', 'monospace'],
        'space': ['Space Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}