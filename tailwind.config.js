/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#2C7BE5',
        secondary: '#28A745',
        accent: '#FFC107',
        error: '#DC3545',
        background: '#0F172A',
        card: '#1E293B',
        'text-primary': '#E2E8F0',
        'text-secondary': '#94A3B8',
        glow: '#00FFFF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            opacity: '1',
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.5)',
          },
          '50%': {
            opacity: '.8',
            boxShadow: '0 0 30px rgba(0, 255, 255, 0.8)',
          },
        },
      },
    },
  },
  plugins: [],
}
