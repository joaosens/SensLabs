/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#121214',
        graphite: '#18181b',
        steel: '#71717a',
        titanium: '#a1a1aa',
        silver: '#e4e4e7',
        ice: '#fafafa'
      },
      fontFamily: {
        mono: ['"IBM Plex Sans"', '"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif']
      },
      backgroundImage: {
        'blueprint-grid':
          'linear-gradient(to right, rgba(161, 161, 170, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(161, 161, 170, 0.06) 1px, transparent 1px)'
      },
      backgroundSize: {
        'blueprint-grid': '40px 40px'
      }
    }
  },
  plugins: []
};
