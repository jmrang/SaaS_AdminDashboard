// Core data model types for the Business Analytics Dashboard.
// These types are designed so mock data in `data/mock.ts` can later be
// swapped out for real API responses without changing consumer code.

export type CustomerStatus = 'active' | 'inactive' | 'pending';

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  status: CustomerStatus;
  joinDate: string; // ISO date string
  totalSpend: number;
  phone?: string;
  location?: string;
}

export type TransactionStatus = 'Completed' | 'Pending' | 'Failed';

export type PaymentMethod =
  | 'Credit Card'
  | 'PayPal'
  | 'Bank Transfer'
  | 'Debit Card'
  | 'Crypto';

export interface Transaction {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  date: string; // ISO date string
  paymentMethod: PaymentMethod;
  status: TransactionStatus;
}

export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string; // ISO date string
  read: boolean;
  type: NotificationType;
}

export interface RevenueDataPoint {
  date: string; // ISO date string
  revenue: number;
}

export interface CategoryRevenue {
  category: string;
  revenue: number;
}

export interface TrafficSource {
  source: string;
  value: number;
}

export interface KpiSummary {
  id: string;
  label: string;
  value: string;
  changePercent: number;
  trend: 'up' | 'down';
  icon: 'revenue' | 'users' | 'customers' | 'conversion';
}

export type TimeRange = '7d' | '30d' | '90d' | '1y';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  bio?: string;
  avatarUrl?: string;
}

export interface NotificationPreferences {
  emailAlerts: boolean;
  pushNotifications: boolean;
  weeklySummary: boolean;
  productUpdates: boolean;
}
