/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'romantic-pink': {
          50: '#fef7f7',
          100: '#fce8e8',
          200: '#fad0d0',
          300: '#f6a8a8',
          400: '#f07979',
          500: '#e54d4d',
          600: '#d13333',
          700: '#b02525',
          800: '#941f1f',
          900: '#7d1f1f',
        },
        'warm-gold': {
          50: '#fffef7',
          100: '#fff9e6',
          200: '#fff1c7',
          300: '#ffe394',
          400: '#ffd860',
          500: '#ffc947',
          600: '#f5a623',
          700: '#d4861a',
          800: '#b36b15',
          900: '#935717',
        },
        'soft-purple': {
          50: '#faf9ff',
          100: '#f4f1ff',
          200: '#ebe6ff',
          300: '#ddd1ff',
          400: '#c7b3ff',
          500: '#ab8dff',
          600: '#9066f7',
          700: '#7c4ce3',
          800: '#6640bf',
          900: '#56389c',
        }
      },
      fontFamily: {
        'display': ['Inter', 'system-ui', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        }
      }
    },
  },
  plugins: [],
}