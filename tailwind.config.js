/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cargill: {
          black: '#000000',
          green: '#2E7D32',
          gold: '#FFB300',
          'green-light': '#4CAF50',
          'green-dark': '#1B5E20',
          'gold-light': '#FFC107',
          'gold-dark': '#FFA000',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        bengali: ['Noto Sans Bengali', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}