import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#000000', // Pure OLED Black
          900: '#050505',
          850: '#0A0A0A',
          800: '#121212',
          700: '#1C1C1E',
        },
        neon: {
          violet: '#8356FF',
          cyan: '#22D3EE',
          blue: '#60A5FA',
          rose: '#F43F5E', // Added cinematic rose/red
        },
        ink: {
          950: '#0B0F1A',
          900: '#101827',
          800: '#162033',
          700: '#1C2840',
        },
        lavender: {
          50: '#F6F3FF',
          100: '#EEE8FF',
          200: '#DED3FF',
          400: '#B9A4FF',
          500: '#9B7BFF',
          600: '#8356FF',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(16, 24, 39, 0.10)',
        midnight: '0 18px 60px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
} satisfies Config

