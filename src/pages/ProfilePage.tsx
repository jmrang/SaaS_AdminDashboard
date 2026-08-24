import { useEffect, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/common/PageHeader';

interface FormErrors {
  name?: string;
  email?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ProfilePage = () => {
  const { user, updateUser } = useAuth();

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [bio, setBio] = useState(user?.bio ?? '');
  const [errors, setErrors] = useState<FormErrors>({});
  const [dirty, setDirty] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);

  // Keep fields in sync if the auth user changes (e.g. after logout/login).
  useEffect(() => {
    setName(user?.name ?? '');
    setEmail(user?.email ?? '');
    setPhone(user?.phone ?? '');
    setBio(user?.bio ?? '');
    setDirty(false);
  }, [user]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!email.trim()) next.email = 'Email is required';
    else if (!EMAIL_REGEX.test(email.trim())) next.email = 'Enter a valid email address';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    updateUser({ name: name.trim(), email: email.trim(), phone, bio });
    setDirty(false);
    setSavedOpen(true);
  };

  return (
    <Box maxWidth={720}>
      <PageHeader title="Profile" subtitle="Manage your personal information" />

      <Card>
        <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
          <Stack spacing={4}>
            {/* Avatar header */}
            <Stack direction="row" spacing={3} alignItems="center">
              <Avatar src={user?.avatarUrl} sx={{ width: 88, height: 88, fontSize: 32 }}>
                {name[0]?.toUpperCase() ?? 'U'}
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  {name || 'Your name'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {email}
                </Typography>
              </Box>
            </Stack>

            <Divider />

            <Stack spacing={2.5} component="form" onSubmit={(e) => { e.preventDefault(); handleSave(); }} noValidate>
              <TextField
                label="Full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setDirty(true);
                }}
                error={Boolean(errors.name)}
                helperText={errors.name}
                fullWidth
              />
              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setDirty(true);
                }}
                error={Boolean(errors.email)}
                helperText={errors.email}
                fullWidth
              />
              <TextField
                label="Phone"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setDirty(true);
                }}
                placeholder="+1 (555) 000-0000"
                fullWidth
              />
              <TextField
                label="Bio"
                value={bio}
                onChange={(e) => {
                  setBio(e.target.value);
                  setDirty(true);
                }}
                multiline
                minRows={3}
                maxRows={6}
                fullWidth
                inputProps={{ maxLength: 240 }}
                helperText={`${bio.length}/240`}
              />

              <Stack direction="row" spacing={1.5} justifyContent="flex-end">
                <Button
                  onClick={() => {
                    setName(user?.name ?? '');
                    setEmail(user?.email ?? '');
                    setPhone(user?.phone ?? '');
                    setBio(user?.bio ?? '');
                    setErrors({});
                    setDirty(false);
                  }}
                  disabled={!dirty}
                >
                  Reset
                </Button>
                <Button
                  variant="contained"
                  onClick={handleSave}
                  disabled={!dirty}
                  type="submit"
                >
                  Save changes
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar
        open={savedOpen}
        autoHideDuration={3000}
        onClose={() => setSavedOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled">
          Profile updated (stored locally)
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProfilePage;
