/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#829AB1',
          500: '#627D98',
          600: '#486581',
          700: '#334E68',
          800: '#1B365D',
          900: '#0B1F3A',
          950: '#061224',
        },
        gold: {
          50: '#FCF9EE',
          100: '#F7EFCF',
          200: '#EEDD9B',
          300: '#E5C662',
          400: '#D4AF37',
          500: '#B89222',
          600: '#967217',
          700: '#745613',
          800: '#594213',
          900: '#463412',
        },
        ivory: {
          50: '#FFFFFF',
          100: '#FCFBF8',
          200: '#F7F4EC',
          300: '#EFEADF',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -12px rgba(11, 31, 58, 0.14)',
        'luxury-hover': '0 28px 60px -12px rgba(11, 31, 58, 0.22)',
        'gold-glow': '0 10px 30px -6px rgba(212, 175, 55, 0.35)',
      },
      backgroundImage: {
        'navy-radial':
          'radial-gradient(circle at top right, rgba(27, 54, 93, 0.9), rgba(6, 18, 36, 1))',
        'gold-shimmer':
          'linear-gradient(120deg, #B89222 0%, #E5C662 45%, #D4AF37 65%, #967217 100%)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
