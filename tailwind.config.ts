import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'forest-green': '#6BA96C',
        'leaf-green': '#A8D5A7',
        'deep-forest': '#4A7C4E',
        'sky-blue': '#87CEEB',
        'sunset-orange': '#F4A460',
        'earth-brown': '#D4A574',
        'cream-yellow': '#F4E5C2',
        'cream-white': '#FFF8F0',
        'soft-gray': '#E8E8E0',
        'warm-black': '#3A3A35',
        'mist-gray': '#9B9B8F',
      },
      fontFamily: {
        sans: ['var(--font-pretendard)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-quicksand)', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 16px rgba(58, 58, 53, 0.08)',
        'hover': '0 8px 24px rgba(58, 58, 53, 0.12)',
        'glow': '0 0 0 4px rgba(107, 169, 108, 0.1)',
        'soft': '0 2px 8px rgba(58, 58, 53, 0.05)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 2s linear infinite',
        'fade-in-out': 'fadeInOut 2s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-2deg)' },
          '75%': { transform: 'rotate(2deg)' },
        },
        fadeInOut: {
          '0%, 100%': { opacity: '0', transform: 'translateY(10px)' },
          '20%, 80%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
