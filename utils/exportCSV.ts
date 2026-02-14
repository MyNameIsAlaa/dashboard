import { DashboardData, FilterOptions } from '@/types';

export const exportToCSV = (data: DashboardData, filters: FilterOptions) => {
  const csvRows: string[] = [];

  // Add header
  csvRows.push('Dashboard Export Report');
  csvRows.push(`Export Date: ${new Date().toLocaleString()}`);
  csvRows.push(`Date Range: ${filters.dateRange.label}`);
  csvRows.push(`Region Filter: ${filters.region || 'All Regions'}`);
  csvRows.push(`Traffic Source Filter: ${filters.trafficSource || 'All Sources'}`);
  csvRows.push('');

  // KPI Metrics
  csvRows.push('KPI METRICS');
  csvRows.push('Metric,Value,Previous Value,Change,Change %,Trend');
  data.kpis.forEach((kpi) => {
    const value =
      kpi.format === 'currency'
        ? `$${kpi.value.toLocaleString()}`
        : kpi.format === 'percentage'
        ? `${kpi.value.toFixed(2)}%`
        : kpi.value.toLocaleString();
    
    const previousValue =
      kpi.format === 'currency'
        ? `$${kpi.previousValue.toLocaleString()}`
        : kpi.format === 'percentage'
        ? `${kpi.previousValue.toFixed(2)}%`
        : kpi.previousValue.toLocaleString();

    csvRows.push(
      `${kpi.label},${value},${previousValue},${kpi.change.toFixed(2)},${kpi.changePercentage.toFixed(
        2
      )}%,${kpi.trend}`
    );
  });
  csvRows.push('');

  // Revenue Data
  csvRows.push('REVENUE OVER TIME');
  csvRows.push('Date,Revenue');
  data.revenueData.forEach((item) => {
    csvRows.push(`${item.date},$${item.revenue.toFixed(2)}`);
  });
  csvRows.push('');

  // Users by Region
  csvRows.push('USERS BY REGION');
  csvRows.push('Region,Users,Growth %');
  data.usersByRegion.forEach((item) => {
    csvRows.push(`${item.region},${item.users},${item.growth.toFixed(2)}%`);
  });
  csvRows.push('');

  // Traffic Sources
  csvRows.push('TRAFFIC SOURCES');
  csvRows.push('Source,Value,Percentage');
  data.trafficSources.forEach((item) => {
    csvRows.push(`${item.source},${item.value.toFixed(2)},${item.percentage.toFixed(2)}%`);
  });
  csvRows.push('');

  // Create CSV content
  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `dashboard-export-${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
