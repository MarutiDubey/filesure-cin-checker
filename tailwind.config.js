/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Newsreader"', 'Georgia', 'serif'],
        accentSerif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#f8fafc',
        surface: '#ffffff',
        raised: '#e9eef5',
        ink: {
          primary: '#0f172a',
          secondary: '#334155',
          muted: '#475569',
        },
        accent: {
          DEFAULT: '#1e3a8a',
          hover: '#1e40af',
          soft: '#eff6ff',
        },
        status: {
          valid: '#15803d',
          validSoft: '#f0fdf4',
          invalid: '#dc2626',
          invalidSoft: '#fef2f2',
          warn: '#b45309',
          warnSoft: '#fffbeb',
        },
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
