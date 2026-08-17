/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0B0F17',
          deep: '#070A0F',
          card: '#131A26',
          border: '#1E293B',
          muted: '#334155'
        },
        ivory: {
          DEFAULT: '#FAFAF7',
          paper: '#F4F4EE',
          card: '#FFFFFF',
          border: '#E2E8F0'
        },
        gold: {
          DEFAULT: '#C5A059',
          light: '#DFBE7A',
          dark: '#9A7836'
        },
        legal: {
          navy: '#0F2C59',
          accent: '#2563EB',
          slate: '#475569',
          heading: '#0F172A'
        }
      },
      fontFamily: {
        cinzel: ['"Cinzel"', '"EB Garamond"', '"Cormorant Garamond"', 'serif'],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
