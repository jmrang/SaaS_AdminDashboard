import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  ListItem,
  ListItemText,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useThemeMode } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { NotificationPreferences } from '../data/types';
import PageHeader from '../components/common/PageHeader';

const defaultPrefs: NotificationPreferences = {
  emailAlerts: true,
  pushNotifications: true,
  weeklySummary: false,
  productUpdates: true,
};

const prefLabels: Record<
  keyof NotificationPreferences,
  { title: string; description: string }
> = {
  emailAlerts: {
    title: 'Email alerts',
    description: 'Receive an email for important account activity.',
  },
  pushNotifications: {
    title: 'Push notifications',
    description: 'Get instant push updates on new transactions.',
  },
  weeklySummary: {
    title: 'Weekly summary',
    description: 'A digest of your analytics, sent every Monday.',
  },
  productUpdates: {
    title: 'Product updates',
    description: 'News about features and improvements.',
  },
};

const SettingsPage = () => {
  const { mode, setMode } = useThemeMode();
  const { user } = useAuth();

  const [prefs, setPrefs] = useState<NotificationPreferences>(defaultPrefs);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);

  const togglePref = (key: keyof NotificationPreferences) =>
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <Box maxWidth={760}>
      <PageHeader title="Settings" subtitle="Configure appearance and preferences" />

      <Stack spacing={3}>
        {/* Appearance */}
        <Card>
          <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Appearance
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Choose how the dashboard looks to you. Synced with the topbar toggle.
            </Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button
                variant={mode === 'light' ? 'contained' : 'outlined'}
                startIcon={<LightModeIcon />}
                onClick={() => setMode('light')}
              >
                Light
              </Button>
              <Button
                variant={mode === 'dark' ? 'contained' : 'outlined'}
                startIcon={<DarkModeIcon />}
                onClick={() => setMode('dark')}
              >
                Dark
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Notification preferences */}
        <Card>
          <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Notification preferences
            </Typography>
            <Box>
              {(Object.keys(prefLabels) as Array<keyof NotificationPreferences>).map(
                (key, index, arr) => (
                  <Box key={key}>
                    <ListItem
                      disableGutters
                      secondaryAction={
                        <Switch
                          edge="end"
                          checked={prefs[key]}
                          onChange={() => togglePref(key)}
                          inputProps={{ 'aria-label': prefLabels[key].title }}
                        />
                      }
                    >
                      <ListItemText
                        primary={prefLabels[key].title}
                        secondary={prefLabels[key].description}
                      />
                    </ListItem>
                    {index < arr.length - 1 && <Divider />}
                  </Box>
                ),
              )}
            </Box>
          </CardContent>
        </Card>

        {/* Account */}
        <Card>
          <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Account
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Signed in as {user?.email}. Change your password below.
            </Typography>

            <Stack
              spacing={2.5}
              component="form"
              onSubmit={(e: React.FormEvent) => {
                e.preventDefault();
                if (!currentPassword || !newPassword || !confirmPassword) {
                  setPasswordMessage('Please fill in all password fields.');
                  return;
                }
                if (newPassword.length < 8) {
                  setPasswordMessage('New password must be at least 8 characters.');
                  return;
                }
                if (newPassword !== confirmPassword) {
                  setPasswordMessage('New passwords do not match.');
                  return;
                }
                // UI only — no backend.
                setPasswordMessage('Password updated successfully (UI only).');
                setCurrentPassword('');
                setNewPassword('');
                setConfirmPassword('');
              }}
              noValidate
              sx={{ mt: 1.5 }}
            >
              {passwordMessage && (
                <Alert
                  severity={
                    passwordMessage.startsWith('Password updated') ? 'success' : 'warning'
                  }
                >
                  {passwordMessage}
                </Alert>
              )}
              <TextField
                label="Current password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                autoComplete="current-password"
                fullWidth
              />
              <TextField
                label="New password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                autoComplete="new-password"
                fullWidth
              />
              <TextField
                label="Confirm new password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                error={Boolean(confirmPassword) && confirmPassword !== newPassword}
                helperText={
                  confirmPassword && confirmPassword !== newPassword
                    ? 'Passwords do not match'
                    : undefined
                }
                fullWidth
              />
              <Stack direction="row" justifyContent="flex-end">
                <Button variant="contained" type="submit">
                  Update password
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

      </Stack>
    </Box>
  );
};

export default SettingsPage;
