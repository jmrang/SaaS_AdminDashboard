import { Box, Button, Stack, Typography } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';
import { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export const EmptyState = ({ title, description, action }: EmptyStateProps) => (
  <Stack
    alignItems="center"
    justifyContent="center"
    spacing={1}
    sx={{ py: 8, px: 2, textAlign: 'center' }}
  >
    <Box sx={{ color: 'text.disabled' }}>
      <InboxIcon fontSize="large" />
    </Box>
    <Typography variant="subtitle1" fontWeight={600}>
      {title}
    </Typography>
    {description && (
      <Typography variant="body2" color="text.secondary" maxWidth={320}>
        {description}
      </Typography>
    )}
    {action && <Box sx={{ mt: 1 }}>{action}</Box>}
  </Stack>
);

interface EmptyStateButtonActionProps {
  onClick: () => void;
  label: string;
}

export const ClearFiltersAction = ({ onClick, label }: EmptyStateButtonActionProps) => (
  <Button variant="outlined" size="small" onClick={onClick}>
    {label}
  </Button>
);

export default EmptyState;
