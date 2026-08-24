import { NavLink as RouterNavLink } from 'react-router-dom';
import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AnalyticsIcon from '@mui/icons-material/Insights';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';
import InsightsIcon from '@mui/icons-material/Insights';

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: <DashboardIcon /> },
  { label: 'Analytics', to: '/analytics', icon: <AnalyticsIcon /> },
  { label: 'Customers', to: '/customers', icon: <PeopleIcon /> },
  { label: 'Transactions', to: '/transactions', icon: <ReceiptLongIcon /> },
  { label: 'Notifications', to: '/notifications', icon: <NotificationsIcon /> },
  { label: 'Settings', to: '/settings', icon: <SettingsIcon /> },
];

export const SIDEBAR_WIDTH = 248;
export const SIDEBAR_COLLAPSED_WIDTH = 72;

interface SidebarContentProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export const SidebarContent = ({ collapsed = false, onNavigate }: SidebarContentProps) => (
  <Stack sx={{ height: '100%' }}>
    {/* Brand */}
    <Stack
      direction="row"
      alignItems="center"
      spacing={1.5}
      sx={{
        px: collapsed ? 1.5 : 2.5,
        py: 2.5,
        overflow: 'hidden',
      }}
    >
      <InsightsIcon color="primary" />
      {!collapsed && (
        <Typography variant="h6" fontWeight={700} noWrap>
          InsightHub
        </Typography>
      )}
    </Stack>
    <Divider />

    {/* Navigation */}
    <List sx={{ flexGrow: 1, pt: 1, px: collapsed ? 1 : 1.5 }}>
      {navItems.map((item) => (
        <Tooltip key={item.to} title={collapsed ? item.label : ''} placement="right" disableHoverListener={!collapsed}>
          <ListItemButton
            component={RouterNavLink}
            to={item.to}
            end={item.to === '/'}
            onClick={onNavigate}
            sx={{
              borderRadius: 2,
              mb: 0.5,
              minHeight: 44,
              justifyContent: collapsed ? 'center' : 'flex-start',
              px: 2.5,
              '&.active': {
                bgcolor: (theme) =>
                  theme.palette.mode === 'light'
                    ? 'rgba(79, 70, 229, 0.08)'
                    : 'rgba(129, 140, 248, 0.12)',
                color: 'primary.main',
                '& .MuiListItemIcon-root': {
                  color: 'primary.main',
                },
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: collapsed ? 0 : 2,
                justifyContent: 'center',
              }}
            >
              {item.icon}
            </ListItemIcon>
            {!collapsed && <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 500 }} />}
          </ListItemButton>
        </Tooltip>
      ))}
    </List>

    {!collapsed && (
      <Box sx={{ p: 2 }}>
        <Divider sx={{ mb: 2 }} />
        <Typography variant="caption" color="text.secondary" display="block" align="center">
          v0.1.0 — Mock data only
        </Typography>
      </Box>
    )}
  </Stack>
);
