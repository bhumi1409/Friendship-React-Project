/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ---- Friendship scrapbook palette ----
        blush: {
          50: '#fff5f9',
          100: '#ffe4ef',
          200: '#ffd0e3',   // baby pink
          300: '#ffb3d1',
          400: '#ff8fbb',
          500: '#f96ba3',
        },
        lav: {
          50: '#f6f2ff',
          100: '#ece2fd',
          200: '#ded0fb',   // lavender
          300: '#c9b3f7',
          400: '#b291ef',
          500: '#9a72e6',
        },
        plum: {
          50: '#f6f1fb',
          100: '#e6d9f5',
          200: '#cbb3ea',
          300: '#a884d6',
          400: '#8760b8',
          500: '#6b4e8e',   // deep plum text
          600: '#54397a',
          700: '#3d2a5c',
        },
        butter: {
          50: '#fffdf3',
          100: '#fff8dc',
          200: '#fff0b8',   // light yellow
          300: '#ffe58a',
        },
        cream: '#fffbf6',
      },
      fontFamily: {
        display: ['"Fredoka"', 'ui-rounded', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
        body: ['"Quicksand"', 'sans-serif'],
      },
      borderRadius: {
        soft: '24px',
        'soft-lg': '32px',
      },
      boxShadow: {
        dreamy: '0 8px 32px 0 rgba(155, 114, 230, 0.15)',
        dreamyLg: '0 20px 60px -10px rgba(155, 114, 230, 0.35)',
        glass: '0 8px 32px 0 rgba(255, 179, 209, 0.25)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        floatY: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(6deg)' },
        },
        sparkle: {
          '0%, 100%': { opacity: 0.2, transform: 'scale(0.8)' },
          '50%': { opacity: 1, transform: 'scale(1.15)' },
        },
        blob: {
          '0%, 100%': { borderRadius: '42% 58% 65% 35% / 45% 45% 55% 55%' },
          '50%': { borderRadius: '60% 40% 30% 70% / 50% 60% 40% 50%' },
        },
      },
      animation: {
        floatY: 'floatY 6s ease-in-out infinite',
        sparkle: 'sparkle 2.4s ease-in-out infinite',
        blob: 'blob 10s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
