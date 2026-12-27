/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary JICO SHOES Heritage Palette
        burgundy: {
          DEFAULT: '#702638',
          light: '#8A3348',
          dark: '#521A28',
          deep: '#36101A',
        },
        forest: {
          DEFAULT: '#355B43',
          light: '#457456',
          dark: '#254030',
          deep: '#192B20',
        },
        cream: {
          DEFAULT: '#F4EBDD',
          dark: '#E5D8C3',
        },
        // Supporting Neutrals & Accents
        ivory: {
          DEFAULT: '#FBF8F2',
          warm: '#F7F1E7',
        },
        charcoal: {
          DEFAULT: '#252321',
          soft: '#46413C',
          deep: '#1B1615',
        },
        champagne: {
          DEFAULT: '#B99A62',
          light: '#D3BA8A',
          dark: '#967947',
          muted: '#84693B',
        },
        sage: {
          DEFAULT: '#DCE5D9',
          dark: '#C0CFBB',
        },
        // Legacy semantic aliases mapped to the unified Burgundy/Forest/Cream system
        obsidian: '#252321',
        void: '#1D1416',
        stonebg: '#E4D8C4',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        luxury: '0 32px 80px -24px rgba(37, 35, 33, 0.35)',
        burgundy: '0 14px 36px -12px rgba(112, 38, 56, 0.38)',
        forest: '0 14px 36px -12px rgba(53, 91, 67, 0.35)',
        gold: '0 14px 40px -12px rgba(185, 154, 98, 0.35)',
        card: '0 18px 42px -20px rgba(37, 35, 33, 0.18)',
        'card-3d':
          '0 28px 56px -22px rgba(112, 38, 56, 0.22), 0 0 0 1px rgba(185, 154, 98, 0.38)',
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
          '0%': { transform: 'scale(0.96)', opacity: '0.55' },
          '50%': { transform: 'scale(1.04)', opacity: '0.22' },
          '100%': { transform: 'scale(0.96)', opacity: '0.55' },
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
