import { Chip } from '@mui/material';
import { TransactionStatus } from '../../data/types';

interface StatusChipProps {
  status: TransactionStatus;
  size?: 'small' | 'medium';
}

const config: Record<
  TransactionStatus,
  { color: 'success' | 'warning' | 'error'; label: string }
> = {
  Completed: { color: 'success', label: 'Completed' },
  Pending: { color: 'warning', label: 'Pending' },
  Failed: { color: 'error', label: 'Failed' },
};

export const StatusChip = ({ status, size = 'small' }: StatusChipProps) => (
  <Chip
    size={size}
    color={config[status].color}
    variant="outlined"
    label={config[status].label}
    sx={{
      bgcolor: (theme) =>
        `color-mix(in srgb, ${theme.palette[config[status].color].main} 12%, transparent)`,
      borderColor: (theme) =>
        `color-mix(in srgb, ${theme.palette[config[status].color].main} 45%, transparent)`,
      '& .MuiChip-label': {
        px: 1,
      },
    }}
  />
);

export default StatusChip;
