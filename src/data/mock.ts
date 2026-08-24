import {
  AppNotification,
  CategoryRevenue,
  Customer,
  CustomerStatus,
  KpiSummary,
  PaymentMethod,
  RevenueDataPoint,
  TimeRange,
  Transaction,
  TransactionStatus,
  TrafficSource,
} from './types';

// -----------------------------------------------------------------------------
// Deterministic pseudo-random generator so mock data is stable across reloads.
// -----------------------------------------------------------------------------
let seed = 42;
const seededRandom = (): number => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};

const pick = <T,>(arr: T[]): T => arr[Math.floor(seededRandom() * arr.length)];

const firstNames = [
  'Olivia', 'Liam', 'Emma', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason',
  'Isabella', 'Lucas', 'Mia', 'Elijah', 'Amelia', 'James', 'Harper', 'Benjamin',
  'Evelyn', 'Henry', 'Abigail', 'Alexander', 'Emily', 'Michael', 'Elizabeth',
  'Daniel', 'Sofia', 'Matthew', 'Avery', 'Jackson', 'Ella', 'Sebastian',
];
const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark',
  'Ramirez', 'Lewis', 'Robinson',
];

const customerStatuses: CustomerStatus[] = ['active', 'inactive', 'pending'];
const paymentMethods: PaymentMethod[] = [
  'Credit Card', 'PayPal', 'Bank Transfer', 'Debit Card', 'Crypto',
];
const transactionStatuses: TransactionStatus[] = [
  'Completed', 'Pending', 'Failed',
];

const daysAgoIso = (days: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
};

// -----------------------------------------------------------------------------
// Customers
// -----------------------------------------------------------------------------
export const generateCustomers = (count = 48): Customer[] => {
  const customers: Customer[] = [];
  for (let i = 0; i < count; i += 1) {
    const first = pick(firstNames);
    const last = pick(lastNames);
    const name = `${first} ${last}`;
    const email = `${first.toLowerCase()}.${last.toLowerCase()}${i}@example.com`;
    customers.push({
      id: `cust-${i + 1}`,
      name,
      email,
      avatarUrl: `https://i.pravatar.cc/150?img=${(i % 70) + 1}`,
      status: pick(customerStatuses),
      joinDate: daysAgoIso(Math.floor(seededRandom() * 720)),
      totalSpend: Math.round(seededRandom() * 9500 + 50),
      phone: `+1 (${Math.floor(seededRandom() * 900 + 100)}) 555-${String(
        Math.floor(seededRandom() * 9000 + 1000),
      )}`,
      location: pick([
        'New York, US', 'London, UK', 'Berlin, DE', 'Toronto, CA',
        'Sydney, AU', 'Tokyo, JP', 'Paris, FR', 'Singapore, SG',
      ]),
    });
  }
  return customers;
};

export const mockCustomers: Customer[] = generateCustomers();

// -----------------------------------------------------------------------------
// Transactions
// -----------------------------------------------------------------------------
export const generateTransactions = (
  customers: Customer[],
  count = 80,
): Transaction[] => {
  const transactions: Transaction[] = [];
  for (let i = 0; i < count; i += 1) {
    const customer = pick(customers);
    transactions.push({
      id: `txn-${1000 + i}`,
      customerId: customer.id,
      customerName: customer.name,
      amount: Math.round((seededRandom() * 980 + 20) * 100) / 100,
      date: daysAgoIso(Math.floor(seededRandom() * 365)),
      paymentMethod: pick(paymentMethods),
      status: pick(transactionStatuses),
    });
  }
  return transactions.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
};

export const mockTransactions: Transaction[] = generateTransactions(
  mockCustomers,
);

// -----------------------------------------------------------------------------
// Notifications
// -----------------------------------------------------------------------------
export const mockNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'New customer signed up',
    description: 'Ava Thompson just created a new account.',
    timestamp: daysAgoIso(0),
    read: false,
    type: 'success',
  },
  {
    id: 'notif-2',
    title: 'Payment failed',
    description: 'Transaction txn-1042 failed to process.',
    timestamp: daysAgoIso(0),
    read: false,
    type: 'error',
  },
  {
    id: 'notif-3',
    title: 'Weekly report ready',
    description: 'Your analytics summary for this week is ready to view.',
    timestamp: daysAgoIso(0),
    read: false,
    type: 'info',
  },
  {
    id: 'notif-4',
    title: 'Server maintenance scheduled',
    description: 'Planned downtime this Sunday from 2 AM to 4 AM UTC.',
    timestamp: daysAgoIso(1),
    read: true,
    type: 'warning',
  },
  {
    id: 'notif-5',
    title: 'New feature: Dark mode',
    description: 'You can now switch between light and dark themes.',
    timestamp: daysAgoIso(2),
    read: true,
    type: 'info',
  },
  {
    id: 'notif-6',
    title: 'Subscription renewed',
    description: 'Your Pro plan subscription was renewed successfully.',
    timestamp: daysAgoIso(3),
    read: true,
    type: 'success',
  },
  {
    id: 'notif-7',
    title: 'Unusual login detected',
    description: 'A login attempt was made from a new device.',
    timestamp: daysAgoIso(4),
    read: true,
    type: 'warning',
  },
  {
    id: 'notif-8',
    title: 'Refund processed',
    description: 'A refund for txn-1020 has been processed.',
    timestamp: daysAgoIso(5),
    read: true,
    type: 'info',
  },
];

// -----------------------------------------------------------------------------
// Revenue chart data
// -----------------------------------------------------------------------------
const buildRevenueSeries = (points: number, base: number): RevenueDataPoint[] => {
  const series: RevenueDataPoint[] = [];
  let value = base;
  for (let i = points - 1; i >= 0; i -= 1) {
    value += (seededRandom() - 0.35) * (base * 0.08);
    value = Math.max(value, base * 0.3);
    series.push({
      date: daysAgoIso(i),
      revenue: Math.round(value),
    });
  }
  return series;
};

export const mockRevenueByRange: Record<TimeRange, RevenueDataPoint[]> = {
  '7d': buildRevenueSeries(7, 4200),
  '30d': buildRevenueSeries(30, 4200),
  '90d': buildRevenueSeries(90, 4200),
  '1y': buildRevenueSeries(12, 42000).map((point, idx) => ({
    date: (() => {
      const d = new Date();
      d.setMonth(d.getMonth() - (11 - idx));
      return d.toISOString();
    })(),
    revenue: point.revenue,
  })),
};

// -----------------------------------------------------------------------------
// Category revenue (bar chart) + traffic sources (pie chart)
// -----------------------------------------------------------------------------
export const mockCategoryRevenue: CategoryRevenue[] = [
  { category: 'Software', revenue: 48200 },
  { category: 'Hardware', revenue: 27650 },
  { category: 'Services', revenue: 33900 },
  { category: 'Subscriptions', revenue: 61250 },
  { category: 'Consulting', revenue: 19800 },
];

export const mockTrafficSources: TrafficSource[] = [
  { source: 'Organic Search', value: 42 },
  { source: 'Direct', value: 23 },
  { source: 'Social Media', value: 18 },
  { source: 'Referral', value: 11 },
  { source: 'Email', value: 6 },
];

// -----------------------------------------------------------------------------
// KPI summary cards
// -----------------------------------------------------------------------------
export const mockKpiSummaries: KpiSummary[] = [
  {
    id: 'kpi-revenue',
    label: 'Total Revenue',
    value: '$128,430',
    changePercent: 12.4,
    trend: 'up',
    icon: 'revenue',
  },
  {
    id: 'kpi-active-users',
    label: 'Active Users',
    value: '8,924',
    changePercent: 4.1,
    trend: 'up',
    icon: 'users',
  },
  {
    id: 'kpi-new-customers',
    label: 'New Customers',
    value: '312',
    changePercent: -2.3,
    trend: 'down',
    icon: 'customers',
  },
  {
    id: 'kpi-conversion',
    label: 'Conversion Rate',
    value: '3.42%',
    changePercent: 0.8,
    trend: 'up',
    icon: 'conversion',
  },
];




