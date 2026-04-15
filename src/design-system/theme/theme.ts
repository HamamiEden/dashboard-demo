import { createTheme, type Theme } from '@mui/material/styles';
import { colorTokens, typographyTokens, radiusTokens } from './tokens';

// Build a light MUI theme wired to our design tokens
const buildTheme = (mode: 'light' | 'dark'): Theme => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: colorTokens.brand.primary,
        dark: colorTokens.brand.primaryHover,
        light: colorTokens.brand.primaryLight,
      },
      background: {
        default: isDark ? colorTokens.neutral[900] : colorTokens.neutral[50],
        paper: isDark ? colorTokens.neutral[800] : colorTokens.neutral[0],
      },
      text: {
        primary: isDark ? colorTokens.neutral[50] : colorTokens.neutral[900],
        secondary: isDark ? colorTokens.neutral[400] : colorTokens.neutral[500],
      },
      divider: isDark ? colorTokens.neutral[700] : colorTokens.neutral[200],
      error: { main: colorTokens.error },
      warning: { main: colorTokens.warning },
      success: { main: colorTokens.success },
      info: { main: colorTokens.info },
    },

    typography: {
      fontFamily: typographyTokens.fontFamily,
      fontSize: 14,
      h1: { fontSize: typographyTokens.fontSize['3xl'], fontWeight: typographyTokens.fontWeight.bold },
      h2: { fontSize: typographyTokens.fontSize['2xl'], fontWeight: typographyTokens.fontWeight.semibold },
      h3: { fontSize: typographyTokens.fontSize.xl, fontWeight: typographyTokens.fontWeight.semibold },
      h4: { fontSize: typographyTokens.fontSize.lg, fontWeight: typographyTokens.fontWeight.semibold },
      body1: { fontSize: typographyTokens.fontSize.md },
      body2: { fontSize: typographyTokens.fontSize.sm },
      caption: { fontSize: typographyTokens.fontSize.xs },
    },

    shape: {
      borderRadius: parseInt(radiusTokens.md),
    },

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '*': { boxSizing: 'border-box' },
          body: { margin: 0 },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { textTransform: 'none', fontWeight: typographyTokens.fontWeight.medium },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            border: `1px solid ${isDark ? colorTokens.neutral[700] : colorTokens.neutral[200]}`,
          },
        },
      },
    },
  });
};

export const lightTheme = buildTheme('light');
export const darkTheme = buildTheme('dark');
