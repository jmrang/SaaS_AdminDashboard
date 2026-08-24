import { Card, CardContent, Box, Typography, Stack } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import PaymentsIcon from '@mui/icons-material/Payments';
import GroupIcon from '@mui/icons-material/Group';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import { KpiSummary } from '../../data/types';

const iconMap = {
  revenue: <PaymentsIcon />,
  users: <GroupIcon />,
  customers: <PersonAddAltIcon />,
  conversion: <SwapHorizIcon />,
} as const;

interface KpiCardProps {
  summary: KpiSummary;
}

export const KpiCard = ({ summary }: KpiCardProps) => {
  const isUp = summary.trend === 'up';

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Box
            sx={{
              display: 'inline-flex',
              p: 1.25,
              borderRadius: 3,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
            }}
            aria-hidden
          >
            {iconMap[summary.icon]}
          </Box>

          <Stack direction="row" spacing={0.5} alignItems="center">
            {isUp ? (
              <TrendingUpIcon fontSize="small" color="success" aria-label="trend up" />
            ) : (
              <TrendingDownIcon fontSize="small" color="error" aria-label="trend down" />
            )}
            <Typography
              variant="body2"
              fontWeight={700}
              color={isUp ? 'success.main' : 'error.main'}
            >
              {isUp ? '+' : ''}
              {summary.changePercent.toFixed(1)}%
            </Typography>
          </Stack>
        </Stack>

        <Typography variant="h4" fontWeight={700} sx={{ mt: 2 }}>
          {summary.value}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {summary.label}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default KpiCard;
