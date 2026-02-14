import {
  DashboardData,
  KPIMetric,
  RevenueDataPoint,
  UsersByRegion,
  TrafficSource,
  GrowthTrendPoint,
} from '@/types';

// Utility to generate random number within range
const randomInRange = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Utility to generate random float within range
const randomFloatInRange = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
};

// Generate dates for the last N days
const generateDates = (days: number): string[] => {
  const dates: string[] = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }
  
  return dates;
};

// Generate KPI metrics with realistic values
export const generateKPIMetrics = (): KPIMetric[] => {
  const baseRevenue = randomInRange(450000, 550000);
  const baseUsers = randomInRange(18000, 22000);
  const baseConversion = randomFloatInRange(3.2, 4.8);
  const baseChurn = randomFloatInRange(1.8, 3.2);

  const revenueChange = randomFloatInRange(-5, 15);
  const usersChange = randomFloatInRange(-3, 12);
  const conversionChange = randomFloatInRange(-0.5, 1.2);
  const churnChange = randomFloatInRange(-0.8, 0.5);

  return [
    {
      id: 'revenue',
      label: 'Total Revenue',
      value: baseRevenue,
      previousValue: baseRevenue - (baseRevenue * revenueChange) / 100,
      change: (baseRevenue * revenueChange) / 100,
      changePercentage: revenueChange,
      trend: revenueChange > 0 ? 'up' : revenueChange < 0 ? 'down' : 'neutral',
      format: 'currency',
      icon: '💰',
    },
    {
      id: 'users',
      label: 'Active Users',
      value: baseUsers,
      previousValue: baseUsers - (baseUsers * usersChange) / 100,
      change: (baseUsers * usersChange) / 100,
      changePercentage: usersChange,
      trend: usersChange > 0 ? 'up' : usersChange < 0 ? 'down' : 'neutral',
      format: 'number',
      icon: '👥',
    },
    {
      id: 'conversion',
      label: 'Conversion Rate',
      value: baseConversion,
      previousValue: baseConversion - conversionChange,
      change: conversionChange,
      changePercentage: (conversionChange / baseConversion) * 100,
      trend: conversionChange > 0 ? 'up' : conversionChange < 0 ? 'down' : 'neutral',
      format: 'percentage',
      icon: '📈',
    },
    {
      id: 'churn',
      label: 'Churn Rate',
      value: baseChurn,
      previousValue: baseChurn - churnChange,
      change: churnChange,
      changePercentage: (churnChange / baseChurn) * 100,
      trend: churnChange < 0 ? 'up' : churnChange > 0 ? 'down' : 'neutral', // Lower churn is better
      format: 'percentage',
      icon: '📉',
    },
  ];
};

// Generate revenue data for line chart
export const generateRevenueData = (days: number = 30): RevenueDataPoint[] => {
  const dates = generateDates(days);
  const baseRevenue = 15000;
  
  return dates.map((date, index) => {
    const trend = index * 150;
    const randomVariation = randomFloatInRange(-2000, 3000);
    const revenue = baseRevenue + trend + randomVariation;
    
    return {
      date,
      revenue: Math.max(revenue, 10000),
      previousRevenue: index > 0 ? baseRevenue + (index - 1) * 150 : undefined,
    };
  });
};

// Generate users by region data
export const generateUsersByRegion = (): UsersByRegion[] => {
  const regions = [
    { name: 'North America', base: 8000, growthRange: [5, 15] },
    { name: 'Europe', base: 6500, growthRange: [8, 18] },
    { name: 'Asia Pacific', base: 12000, growthRange: [15, 25] },
    { name: 'Latin America', base: 3500, growthRange: [10, 20] },
    { name: 'Middle East', base: 2500, growthRange: [12, 22] },
    { name: 'Africa', base: 1800, growthRange: [8, 18] },
  ];

  return regions.map((region) => ({
    region: region.name,
    users: region.base + randomInRange(-500, 1500),
    growth: randomFloatInRange(region.growthRange[0], region.growthRange[1]),
  }));
};

// Generate traffic sources data
export const generateTrafficSources = (): TrafficSource[] => {
  const sources = [
    { name: 'Organic Search', baseValue: 42, color: '#0ea5e9' },
    { name: 'Direct', baseValue: 28, color: '#8b5cf6' },
    { name: 'Social Media', baseValue: 18, color: '#ec4899' },
    { name: 'Referral', baseValue: 8, color: '#f59e0b' },
    { name: 'Email', baseValue: 4, color: '#10b981' },
  ];

  const total = sources.reduce((sum, s) => sum + s.baseValue, 0);

  return sources.map((source) => {
    const variation = randomFloatInRange(-2, 2);
    const value = Math.max(source.baseValue + variation, 1);
    
    return {
      source: source.name,
      value,
      percentage: (value / total) * 100,
      color: source.color,
    };
  });
};

// Generate growth trend data
export const generateGrowthTrend = (days: number = 90): GrowthTrendPoint[] => {
  const dates = generateDates(days);
  const baseValue = 10000;
  
  return dates.map((date, index) => {
    const trend = index * 120;
    const seasonality = Math.sin(index / 7) * 1000;
    const randomVariation = randomFloatInRange(-800, 1200);
    const value = baseValue + trend + seasonality + randomVariation;
    const target = baseValue + index * 150;
    
    return {
      date,
      value: Math.max(value, 8000),
      target: Math.max(target, 8000),
    };
  });
};

// Main function to generate all dashboard data
export const generateDashboardData = (): DashboardData => {
  return {
    kpis: generateKPIMetrics(),
    revenueData: generateRevenueData(30),
    usersByRegion: generateUsersByRegion(),
    trafficSources: generateTrafficSources(),
    growthTrend: generateGrowthTrend(90),
    lastUpdated: new Date(),
  };
};

// Generate updated data with small variations (for real-time updates)
export const generateUpdatedData = (previousData: DashboardData): DashboardData => {
  const updateKPIs = (kpis: KPIMetric[]): KPIMetric[] => {
    return kpis.map((kpi) => {
      const changeMultiplier = randomFloatInRange(0.98, 1.02);
      const newValue = kpi.value * changeMultiplier;
      const change = newValue - kpi.value;
      const changePercentage = (change / kpi.value) * 100;
      
      return {
        ...kpi,
        previousValue: kpi.value,
        value: newValue,
        change,
        changePercentage,
        trend: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
      };
    });
  };

  const updateRevenueData = (data: RevenueDataPoint[]): RevenueDataPoint[] => {
    const lastEntry = data[data.length - 1];
    const newDate = new Date();
    newDate.setDate(newDate.getDate());
    
    const newRevenue = lastEntry.revenue * randomFloatInRange(0.95, 1.08);
    
    return [
      ...data.slice(1),
      {
        date: newDate.toISOString().split('T')[0],
        revenue: newRevenue,
        previousRevenue: lastEntry.revenue,
      },
    ];
  };

  return {
    kpis: updateKPIs(previousData.kpis),
    revenueData: updateRevenueData(previousData.revenueData),
    usersByRegion: generateUsersByRegion(),
    trafficSources: generateTrafficSources(),
    growthTrend: previousData.growthTrend,
    lastUpdated: new Date(),
  };
};
