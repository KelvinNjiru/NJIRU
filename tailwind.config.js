module.exports = {
  content: ['./*.html', './shared.js'],
  theme: { extend: {
    colors: {
      graphite: { bg: '#F8F8F6', surface: '#FFFFFF', elevated: '#F1F2EF', border: '#E2E4DF' },
      ink: { primary: '#111827', secondary: '#374151', muted: '#6B7280' },
      amberAccent: '#0F766E', silver: '#0F766E'
    },
    fontFamily: {
      sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace']
    }
  } }
};
