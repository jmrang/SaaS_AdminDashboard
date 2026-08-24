import { useEffect, useState } from 'react';
import { Grid, Skeleton, Box } from '@mui/material';
import PageHeader from '../components/common/PageHeader';
import KpiCard from '../components/dashboard/KpiCard';
import RevenueChart from '../components/dashboard/RevenueChart';
import {
  CategoryRevenueChart,
  TrafficSourcesChart,
} from '../components/dashboard/SecondaryCharts';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import { mockKpiSummaries } from '../data/mock';

// Simulated first-load latency so skeleton states are visible.
const simulateLoading = (ms = 700) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    simulateLoading().then(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        subtitle="A live snapshot of your business performance"
      />

      {/* KPI cards */}
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {mockKpiSummaries.map((summary) => (
          <Grid item xs={12} sm={6} lg={3} key={summary.id}>
            {loading ? (
              <Skeleton variant="rounded" height={148} sx={{ borderRadius: 4 }} />
            ) : (
              <KpiCard summary={summary} />
            )}
          </Grid>
        ))}

        {/* Revenue chart */}
        <Grid item xs={12} lg={8}>
          {loading ? (
            <Skeleton variant="rounded" height={392} sx={{ borderRadius: 4 }} />
          ) : (
            <RevenueChart />
          )}
        </Grid>

        {/* Secondary chart: traffic sources pie */}
        <Grid item xs={12} md={6} lg={4}>
          {loading ? (
            <Skeleton variant="rounded" height={392} sx={{ borderRadius: 4 }} />
          ) : (
            <TrafficSourcesChart />
          )}
        </Grid>

        {/* Category bar chart */}
        <Grid item xs={12} md={6} lg={4}>
          {loading ? (
            <Skeleton variant="rounded" height={420} sx={{ borderRadius: 4 }} />
          ) : (
            <CategoryRevenueChart />
          )}
        </Grid>

        {/* Recent transactions */}
        <Grid item xs={12} lg={8}>
          {loading ? (
            <Skeleton variant="rounded" height={420} sx={{ borderRadius: 4 }} />
          ) : (
            <RecentTransactions />
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;

