export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        green: {
          50:  '#f1f8e9',
          100: '#dcedc8',
          200: '#c5e1a5',
          300: '#aed581',
          400: '#9ccc65',
          500: '#8bc34a',
          600: '#7cb342',
          700: '#558b2f',
          800: '#2E7D32',
          900: '#1b5e20',
        },
        brand: {
          primary:   '#2E7D32',
          secondary: '#4CAF50',
          light:     '#A5D6A7',
          soft:      '#F1F8E9',
        },
        neutral: {
          50:  '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          800: '#424242',
          900: '#333333',
        },
      },
      animation: {
        'float':     'float 6s ease-in-out infinite',
        'float-slow':'float 9s ease-in-out infinite',
        'pulse-slow':'pulse 4s ease-in-out infinite',
        'fade-up':   'fadeUp 0.7s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':      { transform: 'translateY(-18px) rotate(5deg)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'card':  '0 4px 24px rgba(46,125,50,0.10)',
        'card-hover': '0 12px 36px rgba(46,125,50,0.20)',
        'green': '0 4px 24px rgba(76,175,80,0.4)',
      },
    },
  },
  plugins: [],
}