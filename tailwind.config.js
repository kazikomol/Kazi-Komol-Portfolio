/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          emerald: '#10B981', // Emerald 500 as primary accent
          forest: '#065F46', // Deep forest green
          slate: '#475569', // Slate 600 for secondary elements
          dark: '#0B1118',
          card: '#161D26',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
