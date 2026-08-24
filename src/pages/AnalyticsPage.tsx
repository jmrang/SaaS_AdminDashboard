import { useMemo } from 'react';
import {
  Box,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
  useTheme,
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
import PageHeader from '../components/common/PageHeader';
import { CategoryRevenueChart } from '../components/dashboard/SecondaryCharts';
import { mockCategoryRevenue, mockTrafficSources } from '../data/mock';

const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

// Derived stats computed from mock data (swap for API aggregates later).
const AnalyticsPage = () => {
  const theme = useTheme();

  const totalRevenue = useMemo(
    () => mockCategoryRevenue.reduce((sum, c) => sum + c.revenue, 0),
    [],
  );
  const topCategory = useMemo(
    () =>
      [...mockCategoryRevenue].sort((a, b) => b.revenue - a.revenue)[0],
    [],
  );
  const totalTrafficShare = useMemo(
    () => mockTrafficSources.reduce((sum, s) => sum + s.value, 0),
    [],
  );

  const cumulative = useMemo(() => {
    let running = 0;
    return mockCategoryRevenue.map((c) => {
      running += c.revenue;
      return { category: c.category, revenue: running };
    });
  }, []);

  return (
    <Box>
      <PageHeader
        title="Analytics"
        subtitle="Deeper insights derived from your business data"
      />

      {/* Summary strip */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        divider={<Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', sm: 'block' } }} />}
        spacing={{ xs: 2, sm: 3 }}
        sx={{ mb: 3 }}
      >
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              Gross revenue (all categories)
            </Typography>
            <Typography variant="h5" fontWeight={700}>
              {formatCurrency(totalRevenue)}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              Top category
            </Typography>
            <Typography variant="h5" fontWeight={700}>
              {topCategory.category} · {formatCurrency(topCategory.revenue)}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              Traffic sources tracked
            </Typography>
            <Typography variant="h5" fontWeight={700}>
              {mockTrafficSources.length} channels · {totalTrafficShare}% share
            </Typography>
          </CardContent>
        </Card>
      </Stack>

      <Stack spacing={3}>
        <CategoryRevenueChart />

        {/* Cumulative revenue by category */}
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Cumulative revenue curve
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Running total across categories, ordered as listed
            </Typography>
            <Box sx={{ width: '100%', height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cumulative} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0EA5E9" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#0EA5E9" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.4} />
                  <XAxis dataKey="category" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} interval={0} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11 }}
                    width={56}
                    tickFormatter={(v: number) => formatCurrency(v)}
                  />
                  <RechartsTooltip
                    formatter={(value) => [formatCurrency(Number(value)), 'Cumulative']}
                    labelStyle={{ fontWeight: 600 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#0EA5E9"
                    strokeWidth={2.5}
                    fill="url(#analyticsGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>

        <Typography variant="caption" color="text.secondary" align="center" component="div">
          Chart colors adapt to the current {theme.palette.mode} theme.
        </Typography>
      </Stack>
    </Box>
  );
};

export default AnalyticsPage;
