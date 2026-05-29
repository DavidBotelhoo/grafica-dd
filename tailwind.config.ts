import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cyan:    { brand: '#00B4E5' },
        magenta: { brand: '#E91A8C', hover: '#C81579', press: '#A8106A', soft: '#FCE6F1' },
        yellow:  { brand: '#F2B71D' },
        key:     '#111111',
        orange:  { 400: '#FF8A3D', 500: '#F26A1F', 600: '#D9531A', glow: '#C8217C' },
        ink:     { 100: '#E6E6E6', 300: '#B5B5B5', 500: '#6B6B6B', 700: '#3A3A3A', 900: '#1A1A1A' },
        paper:   '#FFFFFF',
        mist:    '#ECEAF0',
        offwhite:'#F7F5F2',
        success: '#1FA84B',
        danger:  '#D43A2F',
      },
      fontFamily: {
        sans:    ['var(--font-poppins)', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['var(--font-barlow)',  'Impact', 'sans-serif'],
      },
      boxShadow: {
        paper:    '0 8px 24px rgba(20,10,0,.12), 0 2px 6px rgba(20,10,0,.08)',
        card:     '0 4px 14px rgba(0,0,0,.08)',
        cardHover:'0 12px 28px rgba(0,0,0,.14)',
        pop:      '0 18px 40px rgba(233,26,140,.28)',
      },
      backgroundImage: {
        'dd-orange':
          'radial-gradient(60% 50% at 18% 70%, rgba(200,33,124,.55), transparent 60%), radial-gradient(45% 40% at 88% 28%, rgba(255,138,61,.55), transparent 60%), linear-gradient(135deg,#D9531A,#F26A1F 50%,#FF8A3D)',
        'dd-cmyk':
          'linear-gradient(180deg,#00B4E5 0 25%,#E91A8C 25% 50%,#111 50% 75%,#F2B71D 75% 100%)',
        'dd-ig':
          'linear-gradient(45deg,#FBBC05 0%,#E91A8C 50%,#7B41B0 100%)',
      },
      borderRadius: {
        pill: '999px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
export default config;
