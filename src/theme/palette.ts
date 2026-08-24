import { PaletteOptions } from '@mui/material/styles';

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: '#4F46E5',
    light: '#818CF8',
    dark: '#3730A3',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#0EA5E9',
    light: '#38BDF8',
    dark: '#0369A1',
    contrastText: '#FFFFFF',
  },
  success: {
    main: '#16A34A',
    light: '#4ADE80',
    dark: '#15803D',
  },
  warning: {
    main: '#D97706',
    light: '#FBBF24',
    dark: '#B45309',
  },
  error: {
    main: '#DC2626',
    light: '#F87171',
    dark: '#991B1B',
  },
  background: {
    default: '#F4F6F8',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#1E293B',
    secondary: '#64748B',
  },
  divider: 'rgba(15, 23, 42, 0.08)',
};

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary: {
    main: '#818CF8',
    light: '#A5B4FC',
    dark: '#4F46E5',
    contrastText: '#0F172A',
  },
  secondary: {
    main: '#38BDF8',
    light: '#7DD3FC',
    dark: '#0EA5E9',
    contrastText: '#0F172A',
  },
  success: {
    main: '#4ADE80',
    light: '#86EFAC',
    dark: '#16A34A',
  },
  warning: {
    main: '#FBBF24',
    light: '#FCD34D',
    dark: '#D97706',
  },
  error: {
    main: '#F87171',
    light: '#FCA5A5',
    dark: '#DC2626',
  },
  background: {
    default: '#0F172A',
    paper: '#1E293B',
  },
  text: {
    primary: '#F1F5F9',
    secondary: '#94A3B8',
  },
  divider: 'rgba(241, 245, 249, 0.08)',
};
