/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#020813',
          900: '#030817',
          800: '#05102a',
          700: '#0a1832',
          600: '#0f2040',
          500: '#152860',
        },
        gold: {
          DEFAULT: '#c9a84c',
          light: '#e0c068',
          dark:  '#a07a30',
        },
        ocean: {
          DEFAULT: '#38bdf8',
          dim:    'rgba(56,189,248,0.15)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
