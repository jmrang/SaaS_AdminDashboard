import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Badge,
  Box,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  Stack,
  Typography,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { useNotifications } from '../../context/NotificationsContext';

const typeIcons = {
  info: <InfoIcon fontSize="small" color="info" />,
  success: <CheckCircleIcon fontSize="small" color="success" />,
  warning: <WarningAmberIcon fontSize="small" color="warning" />,
  error: <ErrorIcon fontSize="small" color="error" />,
};

const relativeTime = (iso: string): string => {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

export const NotificationsMenu = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const { notifications, unreadCount, markAllAsRead, markAsRead } =
    useNotifications();
  const navigate = useNavigate();

  const open = Boolean(anchorEl);
  const preview = notifications.slice(0, 5);

  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <IconButton
        color="inherit"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        aria-label={`notifications (${unreadCount} unread)`}
      >
        <Badge badgeContent={unreadCount} color="error" max={9}>
          <NotificationsIcon />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          elevation: 3,
          sx: { width: 340, maxWidth: 'calc(100vw - 32px)', borderRadius: 3 },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ px: 2, py: 1.5 }}
        >
          <Typography variant="subtitle1" fontWeight={700}>
            Notifications
          </Typography>
          <Box component="span">
            <IconButton
              size="small"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              aria-label="mark all as read"
              title="Mark all as read"
            >
              <DoneAllIcon fontSize="small" />
            </IconButton>
          </Box>
        </Stack>
        <Divider />
        <List disablePadding dense>
          {preview.length === 0 && (
            <ListItemButton disabled>
              <ListItemText primary="You're all caught up!" />
            </ListItemButton>
          )}
          {preview.map((n) => (
            <ListItemButton
              key={n.id}
              onClick={() => {
                markAsRead(n.id);
                navigate('/notifications');
                handleClose();
              }}
              sx={{
                alignItems: 'flex-start',
                bgcolor: n.read ? 'transparent' : 'action.hover',
              }}
            >
              <ListItemIcon sx={{ mt: 0.5 }}>{typeIcons[n.type]}</ListItemIcon>
              <ListItemText
                primary={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {n.title}
                    </Typography>
                    {!n.read && (
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          bgcolor: 'primary.main',
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </Stack>
                }
                secondary={
                  <>
                    <Typography variant="caption" display="block" noWrap>
                      {n.description}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {relativeTime(n.timestamp)}
                    </Typography>
                  </>
                }
              />
            </ListItemButton>
          ))}
        </List>
        <Divider />
        <ListItemButton
          onClick={() => {
            navigate('/notifications');
            handleClose();
          }}
        >
          <ListItemText
            primary="View all notifications"
            primaryTypographyProps={{
              align: 'center',
              color: 'primary',
              fontWeight: 600,
            }}
          />
        </ListItemButton>
      </Menu>
    </>
  );
};
