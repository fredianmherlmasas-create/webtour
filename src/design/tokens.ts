export const tokens = {
  color: {
    primary: '#008000',
    light: '#32CD32',
    dark: '#006400',
    surface: '#FFFFFF',
    muted: '#A9A9A9',
  },
  font: {
    display: "'Syne', system-ui, sans-serif",
    ui: "'Manrope', system-ui, sans-serif",
  },
  motion: {
    easeOutExpo: [0.16, 1, 0.3, 1] as const,
    duration: { fast: 0.2, normal: 0.4, slow: 0.8 },
    stagger: 0.08,
  },
  layout: {
    maxWidth: 1440,
    navScrollThreshold: 80,
  },
} as const;
