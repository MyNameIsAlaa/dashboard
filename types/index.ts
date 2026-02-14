export interface KPIMetric {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  change: number;
  changePercentage: number;
  trend: 'up' | 'down' | 'neutral';
  format: 'currency' | 'number' | 'percentage';
  icon?: string;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
  category?: string;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  previousRevenue?: number;
}

export interface UsersByRegion {
  region: string;
  users: number;
  growth: number;
}

export interface TrafficSource {
  source: string;
  value: number;
  percentage: number;
  color: string;
}

export interface GrowthTrendPoint {
  date: string;
  value: number;
  target?: number;
}

export interface DashboardData {
  kpis: KPIMetric[];
  revenueData: RevenueDataPoint[];
  usersByRegion: UsersByRegion[];
  trafficSources: TrafficSource[];
  growthTrend: GrowthTrendPoint[];
  lastUpdated: Date;
}

export interface FilterOptions {
  dateRange: DateRange;
  region: string | null;
  trafficSource: string | null;
}

export interface DateRange {
  start: Date;
  end: Date;
  label: string;
}

export type ThemeMode = 'light' | 'dark';

export interface ExportData {
  kpis: Record<string, any>[];
  charts: Record<string, any>[];
  filters: FilterOptions;
  exportDate: string;
}
