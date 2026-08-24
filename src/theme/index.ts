import { createTheme, Theme } from '@mui/material/styles';
import { lightPalette, darkPalette } from './palette';
import { typography } from './typography';
import { getComponentOverrides } from './components';

export type ThemeMode = 'light' | 'dark';

const shape = { borderRadius: 12 };

export const buildTheme = (mode: ThemeMode): Theme => {
  const palette = mode === 'light' ? lightPalette : darkPalette;

  const theme = createTheme({
    palette,
    typography,
    shape,
    spacing: 8,
  });

  return createTheme(theme, {
    components: getComponentOverrides(),
  });
};
