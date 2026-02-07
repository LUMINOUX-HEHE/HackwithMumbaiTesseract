import { create } from 'zustand';
import { Alert, MetricData } from '../types/dashboard.types';

interface DashboardStore {
  alerts: Alert[];
  metrics: MetricData[];
  timePeriod: string;
  setTimePeriod: (period: string) => void;
  markAlertRead: (id: string) => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  alerts: [
    { id: '1', title: 'Revenue Dip', description: 'Monthly recurring revenue is down by 4% in the last 7 days.', severity: 'warning', timestamp: '2h ago', category: 'Financial', isRead: false },
    { id: '2', title: 'Competitor Launch', description: 'TechFlow just announced a new AI feature competing with our core product.', severity: 'critical', timestamp: '4h ago', category: 'Competitor', isRead: false },
    { id: '3', title: 'Growth Opportunity', description: 'Sales in the APAC region have increased by 15% with zero extra spend.', severity: 'info', timestamp: '1d ago', category: 'Sales', isRead: true }
  ],
  metrics: [
    { label: 'Total Revenue', value: '$72,400', change: 12.5, trend: 'up', icon: 'DollarSign' },
    { label: 'Customer Growth', value: '2,450', change: 18.2, trend: 'up', icon: 'Users' },
    { label: 'Churn Rate', value: '2.4%', change: -0.4, trend: 'down', icon: 'TrendingUp' },
    { label: 'Avg. Deal Size', value: '$12.2k', change: 5.1, trend: 'up', icon: 'Zap' },
  ],
  timePeriod: '7 Days',
  setTimePeriod: (period) => set({ timePeriod: period }),
  markAlertRead: (id) => set((state) => ({
    alerts: state.alerts.map(a => a.id === id ? { ...a, isRead: true } : a)
  })),
}));
