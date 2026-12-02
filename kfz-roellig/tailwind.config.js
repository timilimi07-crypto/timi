/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/*.html', './public/assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0b0d10', 900: '#12151a', 850: '#171b21', 800: '#1d2229', 700: '#2a3039', 600: '#3a414c', 500: '#5f6773', 400: '#8a929e', 300: '#b5bcc6' },
        paper: '#f4f5f7',
        brand: { 300: '#8fb8ff', 400: '#5b95ff', 500: '#2f74ff', 600: '#1a5ae6', 700: '#1447b8' },
        star: '#fbbc04',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: { site: '84rem' },
      transitionTimingFunction: { out: 'cubic-bezier(.22,1,.36,1)', soft: 'cubic-bezier(.12,.23,.5,1)' },
    },
  },
  plugins: [],
};
