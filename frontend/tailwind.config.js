/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#164E8A',
        deep: '#0F355F',
        royal: '#2878B8',
        gold: '#F4A62A',
        'gold-soft': '#FFD79A',
        'gold-dark': '#DE8E12',
        cream: '#FFF5E6',
        mist: '#F5F8FC',
        ink: '#263449',
        growth: '#27A875',
        'growth-soft': '#E6F7F0',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -30px rgba(22, 78, 138, 0.35)',
        card: '0 25px 70px -40px rgba(22, 78, 138, 0.4)',
        lift: '0 30px 80px -35px rgba(22, 78, 138, 0.45)',
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        progress: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        loadingBar: {
          '0%': { transform: 'translateX(-110%)' },
          '100%': { transform: 'translateX(220%)' },
        },
      },
      animation: {
        kenburns: 'kenburns 9s ease-out forwards',
        shimmer: 'shimmer 1.8s infinite',
        progress: 'progress 7s linear forwards',
        float: 'float 5s ease-in-out infinite',
        'loading-bar': 'loadingBar 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
