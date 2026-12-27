/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#101010',
        void: '#0A0A0A',
        charcoal: '#252525',
        champagne: {
          DEFAULT: '#D4AF65',
          light: '#E8CE96',
          dark: '#B89246',
          muted: '#9C7E3E',
        },
        ivory: {
          DEFAULT: '#F7F5F0',
          warm: '#F1EDE4',
        },
        stonebg: '#EAE8E2',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        luxury: '0 32px 80px -24px rgba(0, 0, 0, 0.45)',
        gold: '0 14px 40px -12px rgba(212, 175, 101, 0.38)',
        card: '0 18px 42px -20px rgba(16, 16, 16, 0.22)',
        'card-3d': '0 30px 60px -24px rgba(16, 16, 16, 0.32), 0 0 0 1px rgba(212, 175, 101, 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'marquee-x': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.96)', opacity: '0.6' },
          '50%': { transform: 'scale(1.04)', opacity: '0.2' },
          '100%': { transform: 'scale(0.96)', opacity: '0.6' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scale-in': 'scale-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        marquee: 'marquee-x 38s linear infinite',
        'pulse-ring': 'pulse-ring 5.5s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        shimmer: 'shimmer 3.6s linear infinite',
      },
    },
  },
  plugins: [],
};
