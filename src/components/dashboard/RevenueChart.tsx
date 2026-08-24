import { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TimeRange } from '../../data/types';
import { mockRevenueByRange } from '../../data/mock';

const timeRanges: TimeRange[] = ['7d', '30d', '90d', '1y'];

const formatDate = (iso: string, range: TimeRange): string => {
  const date = new Date(iso);
  if (range === '1y') {
    return date.toLocaleDateString(undefined, { month: 'short' });
  }
  if (range === '90d') {
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

const RevenueChart = () => {
  const [range, setRange] = useState<TimeRange>('30d');

  const data = useMemo(
    () =>
      mockRevenueByRange[range].map((point) => ({
        ...point,
        label: formatDate(point.date, range),
      })),
    [range],
  );

  const handleRangeChange = (
    _event: React.MouseEvent<HTMLElement>,
    value: TimeRange | null,
  ) => {
    if (value) setRange(value);
  };

  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader
        title="Revenue Overview"
        titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
        subheader="Revenue generated over the selected period"
        action={
          <ToggleButtonGroup
            size="small"
            exclusive
            value={range}
            onChange={handleRangeChange}
            aria-label="revenue time range"
          >
            {timeRanges.map((r) => (
              <ToggleButton key={r} value={r} aria-label={`${r} range`}>
                <Typography variant="caption" fontWeight={600}>
                  {r.toUpperCase()}
                </Typography>
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        }
        sx={{ alignItems: 'flex-start' }}
      />
      <CardContent sx={{ pt: 0 }}>
        <Box sx={{ width: '100%', height: { xs: 240, md: 300 } }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F46E5" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#4F46E5" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.4} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11 }}
                minTickGap={24}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11 }}
                width={56}
                tickFormatter={(value: number) => formatCurrency(value)}
              />
              <RechartsTooltip
                formatter={(value) => [formatCurrency(Number(value)), 'Revenue']}
                labelStyle={{ fontWeight: 600 }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#4F46E5"
                strokeWidth={2.5}
                fill="url(#revenueGradient)"
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default RevenueChart;
