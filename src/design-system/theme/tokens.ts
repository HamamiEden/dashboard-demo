// Design tokens — single source of truth for colours, spacing, radii, shadows, and typography.
// These are intentionally framework-agnostic so they can be published to a shared cloud library.

export const colorTokens = {
  // Brand
  brand: {
    primary: '#2563EB',
    primaryHover: '#1D4ED8',
    primaryLight: '#EFF6FF',
  },

  // Neutrals
  neutral: {
    0: '#FFFFFF',
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },

  // Severity palette — used in heatmap & badges
  severity: {
    critical: {
      base: '#EF4444',
      light: '#FEE2E2',
      medium: '#FECACA',
      dark: '#DC2626',
    },
    high: {
      base: '#F97316',
      light: '#FFEDD5',
      medium: '#FED7AA',
      dark: '#EA580C',
    },
    medium: {
      base: '#EAB308',
      light: '#FEF9C3',
      medium: '#FEF08A',
      dark: '#CA8A04',
    },
    low: {
      base: '#84CC16',
      light: '#F7FEE7',
      medium: '#D9F99D',
      dark: '#65A30D',
    },
  },

  // Semantic
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Chart palette (10 colours for pie/bar)
  chart: [
    '#2563EB', // A1 - blue
    '#7C3AED', // A2 - violet
    '#F97316', // A3 - orange
    '#EF4444', // A4 - red
    '#06B6D4', // A5 - cyan
    '#EC4899', // A6 - pink
    '#10B981', // A7 - emerald
    '#F59E0B', // A8 - amber
    '#84CC16', // A9 - lime
    '#8B5CF6', // A10 - purple
  ],
} as const;

export const spacingTokens = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
} as const;

export const radiusTokens = {
  none: '0px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
} as const;

export const shadowTokens = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.07)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.08)',
} as const;

export const typographyTokens = {
  fontFamily: '"Inter", "Segoe UI", system-ui, sans-serif',
  fontSize: {
    xs: '11px',
    sm: '12px',
    md: '14px',
    lg: '16px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;
