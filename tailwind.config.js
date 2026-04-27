/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50:  '#f3f7f3',
          100: '#e4ede4',
          200: '#c8dcc8',
          300: '#9dc09d',
          400: '#6e9e6e',
          500: '#4d7d4d',
          600: '#3c633c',
          700: '#324f32',
          800: '#29402a',
          900: '#223523',
        },
        cream: {
          50:  '#fdfcfa',
          100: '#f9f7f3',
          200: '#f2ede4',
          300: '#e7dece',
          400: '#d6c9b0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};
