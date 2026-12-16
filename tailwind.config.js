/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          dark: '#080B14',
          light: '#F8FAFC',
        },
        surface: {
          dark: '#0D1322',
          light: '#FFFFFF',
        },
        card: {
          dark: 'rgba(15, 23, 42, 0.65)',
          light: 'rgba(255, 255, 255, 0.85)',
        },
        brand: {
          blue: '#3B82F6',
          electric: '#00F0FF',
          purple: '#8B5CF6',
          violet: '#6366F1',
          cyan: '#06B6D4',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
