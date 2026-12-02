/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-outfit)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        makro: {
          yellow: '#FFDD00',
          yellowHover: '#FFE833',
          ink: '#231E1E',
          secondary: '#4F4B4B',
          amber: '#8A5F10',
          amberBg: 'rgba(255, 221, 0, 0.1)',
        },
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-4deg)' },
          '50%': { transform: 'translateY(-12px) rotate(-1deg)' },
        },
        floatDelayed: {
          '0%, 100%': { transform: 'translateY(0px) rotate(4deg)' },
          '50%': { transform: 'translateY(-14px) rotate(7deg)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-9px)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'float-slow': 'floatSlow 6.5s ease-in-out infinite',
        'float-delayed': 'floatDelayed 7.5s ease-in-out 1.2s infinite',
        'float-gentle': 'floatGentle 5.8s ease-in-out 0.6s infinite',
      },
    },
  },
  plugins: [],
};
