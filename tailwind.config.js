/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // Celulares pequeños o con la barra de Facebook/Instagram encima.
        short: { raw: '(max-height: 720px) and (max-width: 1023px)' },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#F2F4EE',
        surface: '#FDFCF8',
        'surface-2': '#EAEEE3',
        ink: '#1E2A20',
        'ink-soft': '#4B5A4E',
        'ink-faint': '#5C6A5A',
        line: '#DCDFD3',
        forest: '#2F6B4A',
        'forest-dark': '#204A34',
        'forest-tint': '#E4EEE6',
        accent: '#C4552B',
        'accent-dark': '#A3431F',
        'accent-tint': '#F9E4D9',
        cream: '#FFFDF7',
      },
      keyframes: {
        'fade-in-down': {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-down': 'fade-in-down 0.2s ease-out',
      },
    },
  },
  plugins: [],
}
