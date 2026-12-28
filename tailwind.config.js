/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './app/**/*.{vue,js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        // Semantic tokens, driven by CSS variables in main.css so the whole UI
        // (site and dashboard) follows the theme. Use these everywhere.
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--c-surface-2) / <alpha-value>)',
        fg: 'rgb(var(--c-fg) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        soft: 'rgb(var(--c-soft) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        // CozyProxy coral: the accent of the prompt, the logo and every link.
        // `on-brand` is the text colour that sits on a solid coral fill.
        brand: {
          DEFAULT: 'rgb(var(--c-brand) / <alpha-value>)',
          light: '#E89A80',
          dark: '#B4532F',
          600: '#C4623F',
          700: '#A04A2A',
        },
        'on-brand': 'rgb(var(--c-on-brand) / <alpha-value>)',
        accent: '#3FB950',
        // The public site is one dark console in both themes: fixed colours.
        pal: {
          bg: '#0D1117',
          panel: '#161B22',
          raised: '#21262D',
          line: '#30363D',
          fg: '#E6EDF3',
          soft: '#C9D1D9',
          muted: '#8B949E',
          coral: '#D57455',
          green: '#3FB950',
          blue: '#79C0FF',
          yellow: '#E3B341',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(213, 116, 85, 0.45)',
        'glow-sm': '0 0 20px -6px rgba(213, 116, 85, 0.4)',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        // Kept as an alias: the shared dashboard layouts set the wordmark in it.
        term: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
