/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        themeBg: {
          start: '#0F0C29',
          mid: '#302B63',
          end: '#24243E',
        },
        themeAccent: '#A855F7',
        themeSuccess: '#22C55E',
        themeWarning: '#F59E0B',
        themeError: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'shimmer': 'shimmer 2s infinite linear',
        'pulse-subtle': 'pulse-subtle 3s infinite ease-in-out',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        },
        'shimmer': {
          '0%': {
            'background-position': '-200% 0',
          },
          '100%': {
            'background-position': '200% 0',
          },
        },
        'pulse-subtle': {
          '0%, 100%': {
            'opacity': '1',
          },
          '50%': {
            'opacity': '0.7',
          },
        }
      }
    },
  },
  plugins: [],
}
