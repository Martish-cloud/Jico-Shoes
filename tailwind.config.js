/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#101010',
        charcoal: '#252525',
        champagne: {
          DEFAULT: '#D4AF65',
          light: '#E6CA8E',
          dark: '#B89246',
          muted: '#9C7E3E',
        },
        ivory: {
          DEFAULT: '#F7F5F0',
          warm: '#F2EFE8',
        },
        stonebg: '#EAE8E2',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 24px 60px -20px rgba(16, 16, 16, 0.22)',
        gold: '0 10px 30px -10px rgba(212, 175, 101, 0.35)',
        card: '0 12px 32px -16px rgba(16, 16, 16, 0.14)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(-2deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1deg)' },
        },
        'marquee-x': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        marquee: 'marquee-x 34s linear infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
