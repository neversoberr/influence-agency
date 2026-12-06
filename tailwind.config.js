/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        void: '#0B0F00',
        acid: '#C8FF00',
        concrete: '#8F8F8F',
        industrial: '#A7A7A7',
        offwhite: '#F5F5F5',
        ink: '#000000',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'Liberation Mono', 'monospace'],
      },
      fontSize: {
        display: ['clamp(3rem, 9vw, 6.5rem)', { lineHeight: '0.88', letterSpacing: '-0.04em' }],
        'display-sm': ['clamp(2.25rem, 6vw, 4rem)', { lineHeight: '0.92', letterSpacing: '-0.03em' }],
        section: ['clamp(1.75rem, 4vw, 2.75rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        meta: ['11px', { lineHeight: '1.4', letterSpacing: '0.14em' }],
        label: ['12px', { lineHeight: '1.2', letterSpacing: '0.18em' }],
      },
      spacing: {
        unit: '4px',
      },
      transitionDuration: {
        fast: '150ms',
      },
      boxShadow: {
        acid: '4px 4px 0 0 #C8FF00',
        'acid-lg': '8px 8px 0 0 #C8FF00',
        hard: '4px 4px 0 0 #F5F5F5',
        'hard-lg': '8px 8px 0 0 #F5F5F5',
        hairline: '1px 1px 0 0 #C8FF00',
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'marquee-fast': 'marquee 18s linear infinite',
        blink: 'blink 1.1s steps(2, start) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      backgroundImage: {
        grain:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
