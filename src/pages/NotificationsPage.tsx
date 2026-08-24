import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { useNotifications } from '../context/NotificationsContext';
import PageHeader from '../components/common/PageHeader';
import EmptyState from '../components/common/EmptyState';

const typeIcons = {
  info: <InfoIcon color="info" />,
  success: <CheckCircleIcon color="success" />,
  warning: <WarningAmberIcon color="warning" />,
  error: <ErrorIcon color="error" />,
};

const formatTime = (iso: string): string =>
  new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

const formatDay = (iso: string): string =>
  new Date(iso).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

interface Group {
  label: string;
  items: ReturnType<typeof useNotifications>['notifications'];
}

const NotificationsPage = () => {
  const { notifications, unreadCount, markAllAsRead, markAsRead } =
    useNotifications();
  const navigate = useNavigate();

  const groups = useMemo<Group[]>(() => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const today = notifications.filter(
      (n) => new Date(n.timestamp).getTime() >= startOfToday.getTime(),
    );
    const earlier = notifications.filter(
      (n) => new Date(n.timestamp).getTime() < startOfToday.getTime(),
    );

    return [
      { label: 'Today', items: today },
      { label: 'Earlier', items: earlier },
    ].filter((g) => g.items.length > 0);
  }, [notifications]);

  return (
    <Box>
      <PageHeader
        title="Notifications"
        subtitle={unreadCount > 0 ? `${unreadCount} unread` : 'You are all caught up'}
        actions={
          <Button
            variant="outlined"
            startIcon={<DoneAllIcon />}
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            Mark all as read
          </Button>
        }
      />

      {notifications.length === 0 && (
        <Card>
          <EmptyState
            title="No notifications"
            description="New activity will show up here."
          />
        </Card>
      )}

      <Stack spacing={3}>
        {groups.map((group) => (
          <Card key={group.label}>
            <CardContent sx={{ pb: 1 }}>
              <Chip size="small" label={group.label} />
            </CardContent>
            <List disablePadding>
              {group.items.map((n, index) => (
                <Box key={n.id}>
                  {index > 0 && <Divider component="li" />}
                  <ListItem
                    button
                    onClick={() => markAsRead(n.id)}
                    sx={{
                      alignItems: 'flex-start',
                      py: 2,
                      px: { xs: 2, sm: 3 },
                      bgcolor: n.read ? 'transparent' : 'action.hover',
                    }}
                  >
                    <ListItemIcon sx={{ mt: 0.5 }}>{typeIcons[n.type]}</ListItemIcon>
                    <ListItemText
                      primary={
                        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                          <Typography variant="subtitle2" fontWeight={700}>
                            {n.title}
                          </Typography>
                          {!n.read && <DotBadge />}
                        </Stack>
                      }
                      secondary={
                        <>
                          <Typography variant="body2" component="span" display="block">
                            {n.description}
                          </Typography>
                          <Typography variant="caption" component="span" color="text.secondary">
                            {new Date(n.timestamp).toDateString() === new Date().toDateString()
                              ? `Today at ${formatTime(n.timestamp)}`
                              : `${formatDay(n.timestamp)}, ${formatTime(n.timestamp)}`}
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                </Box>
              ))}
            </List>
          </Card>
        ))}
      </Stack>

      <Typography variant="caption" color="text.secondary" display="block" align="center" sx={{ mt: 4 }}>
        Tip: click any notification to mark it as read.
      </Typography>

      <Button onClick={() => navigate('/')} sx={{ mt: 1 }}>
        Back to dashboard
      </Button>
    </Box>
  );
};

const DotBadge = () => (
  <Box
    sx={{
      width: 8,
      height: 8,
      borderRadius: '50%',
      bgcolor: 'primary.main',
      flexShrink: 0,
    }}
    aria-label="unread"
  />
);

export default NotificationsPage;
