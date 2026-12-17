/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#722F45',
          dark: '#582234',
          light: '#8E3E58',
        },
        gold: {
          DEFAULT: '#C6A15B',
          dark: '#A88440',
          light: '#DFC592',
        },
        ivory: {
          DEFAULT: '#FAF7F2',
          dark: '#F1ECE3',
        },
        blush: {
          DEFAULT: '#F3E4E5',
          light: '#FAF0F1',
        },
        charcoal: {
          DEFAULT: '#292929',
          muted: '#5A5557',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(114, 47, 69, 0.06)',
        elevated: '0 16px 40px rgba(41, 41, 41, 0.09)',
      },
    },
  },
  plugins: [],
};
