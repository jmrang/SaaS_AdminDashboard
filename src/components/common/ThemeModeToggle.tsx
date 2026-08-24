import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useThemeMode } from '../../context/ThemeContext';

interface ThemeModeToggleProps {
  tooltip?: string;
}

export const ThemeModeToggle = ({ tooltip = 'Toggle light/dark mode' }: ThemeModeToggleProps) => {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Tooltip title={tooltip}>
      <IconButton onClick={toggleMode} color="inherit" aria-label="toggle theme mode">
        {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
      </IconButton>
    </Tooltip>
  );
};
