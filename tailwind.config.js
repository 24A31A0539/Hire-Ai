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
          primary: '#4A90D9', // Primary Blue
          secondary: '#008080', // Teal
          accent: '#EF4444', // Red
          bg: '#FFFFFF', // White background
          bgSecondary: '#F8F9FA', // Off-white secondary background
          card: '#FFFFFF', // Cards background
          border: '#E5E7EB', // Soft borders
          textPrimary: '#1A1A2E', // Primary dark text
          textMuted: '#6B7280', // Secondary gray text
          green: '#10B981',
          orange: '#F59E0B',
          red: '#EF4444',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
