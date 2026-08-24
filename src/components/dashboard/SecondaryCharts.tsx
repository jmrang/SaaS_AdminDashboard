import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Stack,
  Typography,
} from '@mui/material';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useThemeMode } from '../../context/ThemeContext';
import { mockCategoryRevenue, mockTrafficSources } from '../../data/mock';

const PIE_COLORS = ['#4F46E5', '#0EA5E9', '#22C55E', '#F59E0B', '#EC4899'];

const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

export const CategoryRevenueChart = () => (
  <Card sx={{ height: '100%' }}>
    <CardHeader
      title="Revenue by Category"
      titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
      subheader="All-time gross revenue per product line"
    />
    <CardContent sx={{ pt: 0 }}>
      <Box sx={{ width: '100%', height: { xs: 240, md: 300 } }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={mockCategoryRevenue}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.4} />
            <XAxis
              dataKey="category"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              interval={0}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              width={56}
              tickFormatter={(value: number) => formatCurrency(value)}
            />
            <RechartsTooltip
              cursor={{ fillOpacity: 0.06 }}
              formatter={(value) => [formatCurrency(Number(value)), 'Revenue']}
              labelStyle={{ fontWeight: 600 }}
            />
            <Bar dataKey="revenue" radius={[6, 6, 0, 0]} maxBarSize={42}>
              {mockCategoryRevenue.map((entry, index) => (
                <Cell key={entry.category} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </CardContent>
  </Card>
);

export const TrafficSourcesChart = () => {
  const { mode } = useThemeMode();
  const legendColor = mode === 'light' ? '#475569' : '#94A3B8';

  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader
        title="Traffic Sources"
        titleTypographyProps={{ variant: 'h6', fontWeight: 700 }}
        subheader="Share of visits by acquisition channel"
      />
      <CardContent sx={{ pt: 0 }}>
        <Box sx={{ width: '100%', height: { xs: 240, md: 300 } }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockTrafficSources}
                dataKey="value"
                nameKey="source"
                innerRadius="55%"
                outerRadius="80%"
                paddingAngle={3}
                strokeWidth={0}
              >
                {mockTrafficSources.map((entry, index) => (
                  <Cell key={entry.source} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip formatter={(value) => [`${value}%`, 'Share']} />
              <Legend
                iconType="circle"
                wrapperStyle={{ fontSize: 12, color: legendColor }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Box>
        <Stack direction="row" justifyContent="center" sx={{ mt: -1 }}>
          <Typography variant="caption" color="text.secondary">
            Share of total sessions (%)
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};
