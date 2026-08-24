import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Box,
  IconButton,
  Paper,
  Stack,
  Toolbar,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import { ThemeModeToggle } from '../common/ThemeModeToggle';
import { NotificationsMenu } from './NotificationsMenu';
import { ProfileMenu } from './ProfileMenu';

interface TopbarProps {
  onOpenSidebar: () => void;
}

export const Topbar = ({ onOpenSidebar }: TopbarProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const location = useLocation();

  // Initialize search box from ?q= so it stays consistent with list filters.
  const initialQuery = new URLSearchParams(location.search).get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(new URLSearchParams(location.search).get('q') ?? '');
  }, [location.search]);

  const submitSearch = (value: string) => {
    const q = value.trim().toLowerCase();
    if (!q) return;

    if (location.pathname.startsWith('/customers')) {
      navigate(`/customers?q=${encodeURIComponent(q)}`, { replace: true });
    } else if (location.pathname.startsWith('/transactions')) {
      navigate(`/transactions?q=${encodeURIComponent(q)}`, { replace: true });
    } else {
      navigate(`/customers?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        color: 'text.primary',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar sx={{ gap: 1.5, px: { xs: 1.5, sm: 2.5 } }}>
        <IconButton
          onClick={onOpenSidebar}
          sx={{ display: { xs: 'inline-flex', sm: 'none' }, mr: -0.5 }}
          aria-label="open navigation drawer"
        >
          <MenuIcon />
        </IconButton>

        {/* Search */}
        <Paper
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            submitSearch(query);
          }}
          elevation={0}
          sx={{
            flex: 1,
            maxWidth: 480,
            display: 'flex',
            alignItems: 'center',
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            px: 1.5,
            py: 0.25,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
            <SearchIcon fontSize="small" />
          </Box>
          <Box
            component="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isMobile ? 'Search…' : 'Search customers or transactions…'}
            aria-label="search"
            sx={{
              flex: 1,
              minWidth: 0,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: 'text.primary',
              typography: 'body2',
              py: 1,
              px: 1,
            }}
          />
          {query && (
            <IconButton size="small" onClick={() => setQuery('')} aria-label="clear search">
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </Paper>

        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ ml: 'auto' }}>
          <ThemeModeToggle />
          <NotificationsMenu />
          <ProfileMenu />
        </Stack>
      </Toolbar>
    </AppBar>
  );
};
