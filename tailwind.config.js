/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#FFC107',
          orange: '#FF6B00',
          red: '#E53935',
          black: '#121212',
          dark: '#1a1a1a',
          card: '#1e1e1e',
        }
      },
    },
  },
  plugins: [],
}
