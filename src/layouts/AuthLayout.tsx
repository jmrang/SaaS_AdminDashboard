import { Box, Card, CardContent, Container, Stack, Typography } from '@mui/material';
import { Outlet } from 'react-router-dom';
import InsightsIcon from '@mui/icons-material/Insights';
import { useThemeMode } from '../context/ThemeContext';
import { ThemeModeToggle } from '../components/common/ThemeModeToggle';

export const AuthLayout = () => {
  const { mode } = useThemeMode();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background:
          mode === 'light'
            ? 'linear-gradient(135deg, #EEF2FF 0%, #F4F6F8 50%, #E0F2FE 100%)'
            : 'linear-gradient(135deg, #1E1B4B 0%, #0F172A 55%, #082F49 100%)',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 2 }}>
        <ThemeModeToggle />
      </Box>

      <Container maxWidth="sm" sx={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <Card elevation={mode === 'light' ? 3 : 8} sx={{ width: '100%', mb: 8 }}>
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            <Stack spacing={1} direction="row" alignItems="center" justifyContent="center" sx={{ mb: 3 }}>
              <InsightsIcon color="primary" fontSize="large" />
              <Typography variant="h5" component="span" fontWeight={700}>
                InsightHub
              </Typography>
            </Stack>
            <Outlet />
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};
