import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { DEMO_CREDENTIALS, useAuth } from '../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  email?: string;
  password?: string;
}

const validate = (email: string, password: string): FormErrors => {
  const errors: FormErrors = {};
  if (!email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }
  return errors;
};

const LoginPage = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const from =
    (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? '/';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleEmailBlur = () => setTouched((t) => ({ ...t, email: true }));
  const handlePasswordBlur = () => setTouched((t) => ({ ...t, password: true }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    const validation = validate(email, password);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitError(null);
    setSubmitting(true);
    try {
      await login(email, password, remember);
      navigate(from, { replace: true });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Login failed. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setSubmitError(null);
    setTouched({});
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={2.5}>
        <Box>
          <Typography variant="h5" fontWeight={700} align="center">
            Welcome back
          </Typography>
          <Typography variant="body2" color="text.secondary" align="center">
            Sign in to your analytics dashboard
          </Typography>
        </Box>

        {submitError && <Alert severity="error">{submitError}</Alert>}

        <TextField
          id="email"
          name="email"
          label="Email"
          type="email"
          fullWidth
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={handleEmailBlur}
          error={Boolean(touched.email && errors.email)}
          helperText={touched.email ? errors.email : undefined}
        />

        <TextField
          id="password"
          name="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          fullWidth
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={handlePasswordBlur}
          error={Boolean(touched.password && errors.password)}
          helperText={touched.password ? errors.password : undefined}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={showPassword ? 'hide password' : 'show password'}
                  onClick={() => setShowPassword((s) => !s)}
                  edge="end"
                  size="small"
                >
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <FormControlLabel
          control={
            <Checkbox
              name="remember"
              color="primary"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
          }
          label={<Typography variant="body2">Remember me</Typography>}
        />

        <Button type="submit" variant="contained" size="large" fullWidth disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </Button>

        <Divider>
          <Typography variant="caption" color="text.secondary">
            Demo credentials
          </Typography>
        </Divider>

        <Button size="small" onClick={fillDemo}>
          Fill demo credentials ({DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password})
        </Button>

        <Typography variant="body2" color="text.secondary" align="center">
          Any valid non-empty email and 8+ character password will also work in this mock.
        </Typography>
      </Stack>
    </Box>
  );
};

export default LoginPage;

