/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#071528',
          900: '#0B1F3A',
          800: '#102A43',
          700: '#1B3B5F',
        },
        saffron: {
          500: '#F59E0B',
          600: '#EA580C',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(11, 31, 58, 0.08)',
        elevated: '0 20px 50px -12px rgba(11, 31, 58, 0.16)',
      },
    },
  },
  plugins: [],
};
