/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050810',
        abyss: '#0a0f1c',
        navy: '#0d1425',
        panel: '#0f1729',
        cyan: {
          DEFAULT: '#00e5ff',
          soft: '#5df6ff',
          dim: '#0891a8',
        },
        violet: {
          DEFAULT: '#a855f7',
          soft: '#c084fc',
          dim: '#7c3aed',
        },
        amber: {
          DEFAULT: '#ffb020',
        },
      },
      fontFamily: {
        display: ['"Chakra Petch"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(0,229,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.06) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 16px rgba(0,229,255,0.25)',
        'glow-violet': '0 0 16px rgba(168,85,247,0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        scan: 'scan 3s linear infinite',
        'spin-slow': 'spin 12s linear infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
