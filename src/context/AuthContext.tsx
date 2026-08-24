import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AuthUser } from '../data/types';

const AUTH_STORAGE_KEY = 'bad-auth-token';
const REMEMBER_KEY = 'bad-remember-me';

// Demo credentials for the mocked login flow.
export const DEMO_CREDENTIALS = {
  email: 'demo@example.com',
  password: 'password123',
};

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, remember: boolean) => Promise<void>;
  logout: () => void;
  updateUser: (patch: Partial<AuthUser>) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const DEMO_USER: AuthUser = {
  id: 'user-demo',
  name: 'Jan Michael Ang',
  email: DEMO_CREDENTIALS.email,
  phone: '+1 (555) 010-2030',
  bio: 'Product-minded admin exploring analytics.',
  avatarUrl: 'https://i.pravatar.cc/150?img=12',
};

const readStoredToken = (): string | null => {
  // "Remember me" persists in localStorage; otherwise sessionStorage.
  return (
    localStorage.getItem(AUTH_STORAGE_KEY) ??
    sessionStorage.getItem(AUTH_STORAGE_KEY)
  );
};

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session on first mount if a token exists.
  useEffect(() => {
    const token = readStoredToken();
    if (token) {
      setUser(DEMO_USER);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(
    async (email: string, password: string, remember: boolean) => {
      // Simulated network latency so loading states are visible.
      await new Promise((resolve) => setTimeout(resolve, 600));

      const isDemoMatch =
        email.trim().toLowerCase() === DEMO_CREDENTIALS.email &&
        password === DEMO_CREDENTIALS.password;
      const isValid = (email.trim().length > 0 && password.length > 0);

      if (!isDemoMatch && !isValid) {
        throw new Error('Invalid email or password');
      }

      const token = `fake-jwt-${Date.now()}`;
      if (remember) {
        localStorage.setItem(AUTH_STORAGE_KEY, token);
        localStorage.setItem(REMEMBER_KEY, 'true');
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
      } else {
        sessionStorage.setItem(AUTH_STORAGE_KEY, token);
        localStorage.removeItem(AUTH_STORAGE_KEY);
        localStorage.removeItem(REMEMBER_KEY);
      }

      setUser({ ...DEMO_USER, email: email.trim() || DEMO_USER.email });
    },
    [],
  );

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(REMEMBER_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
  }, []);

  const updateUser = useCallback((patch: Partial<AuthUser>) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      isLoading,
      login,
      logout,
      updateUser,
    }),
    [user, isLoading, login, logout, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthContextProvider');
  }
  return ctx;
};
