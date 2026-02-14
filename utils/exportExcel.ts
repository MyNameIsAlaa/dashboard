import * as XLSX from 'xlsx';
import { DashboardData, FilterOptions } from '@/types';

export const exportToExcel = (data: DashboardData, filters: FilterOptions) => {
  // Create a new workbook
  const workbook = XLSX.utils.book_new();

  // Sheet 1: Summary
  const summaryData = [
    ['Dashboard Export Report'],
    ['Export Date', new Date().toLocaleString()],
    ['Date Range', filters.dateRange.label],
    ['Region Filter', filters.region || 'All Regions'],
    ['Traffic Source Filter', filters.trafficSource || 'All Sources'],
    [],
  ];
  const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(workbook, summarySheet, 'Summary');

  // Sheet 2: KPI Metrics
  const kpiData = [
    ['Metric', 'Value', 'Previous Value', 'Change', 'Change %', 'Trend'],
    ...data.kpis.map((kpi) => {
      const value =
        kpi.format === 'currency'
          ? kpi.value
          : kpi.format === 'percentage'
          ? kpi.value / 100
          : kpi.value;

      const previousValue =
        kpi.format === 'currency'
          ? kpi.previousValue
          : kpi.format === 'percentage'
          ? kpi.previousValue / 100
          : kpi.previousValue;

      return [
        kpi.label,
        value,
        previousValue,
        kpi.change,
        kpi.changePercentage / 100,
        kpi.trend,
      ];
    }),
  ];
  const kpiSheet = XLSX.utils.aoa_to_sheet(kpiData);

  // Format currency and percentage columns
  const kpiRange = XLSX.utils.decode_range(kpiSheet['!ref'] || 'A1');
  for (let row = 1; row <= kpiRange.e.r; row++) {
    const valueCell = XLSX.utils.encode_cell({ r: row, c: 1 });
    const prevValueCell = XLSX.utils.encode_cell({ r: row, c: 2 });
    const changePercentCell = XLSX.utils.encode_cell({ r: row, c: 4 });

    if (kpiSheet[valueCell]) {
      const kpi = data.kpis[row - 1];
      if (kpi.format === 'currency') {
        kpiSheet[valueCell].z = '$#,##0.00';
        kpiSheet[prevValueCell].z = '$#,##0.00';
      } else if (kpi.format === 'percentage') {
        kpiSheet[valueCell].z = '0.00%';
        kpiSheet[prevValueCell].z = '0.00%';
      }
    }
    if (kpiSheet[changePercentCell]) {
      kpiSheet[changePercentCell].z = '0.00%';
    }
  }

  XLSX.utils.book_append_sheet(workbook, kpiSheet, 'KPI Metrics');

  // Sheet 3: Revenue Data
  const revenueData = [
    ['Date', 'Revenue'],
    ...data.revenueData.map((item) => [item.date, item.revenue]),
  ];
  const revenueSheet = XLSX.utils.aoa_to_sheet(revenueData);

  // Format revenue column
  const revenueRange = XLSX.utils.decode_range(revenueSheet['!ref'] || 'A1');
  for (let row = 1; row <= revenueRange.e.r; row++) {
    const revenueCell = XLSX.utils.encode_cell({ r: row, c: 1 });
    if (revenueSheet[revenueCell]) {
      revenueSheet[revenueCell].z = '$#,##0.00';
    }
  }

  XLSX.utils.book_append_sheet(workbook, revenueSheet, 'Revenue');

  // Sheet 4: Users by Region
  const regionData = [
    ['Region', 'Users', 'Growth %'],
    ...data.usersByRegion.map((item) => [item.region, item.users, item.growth / 100]),
  ];
  const regionSheet = XLSX.utils.aoa_to_sheet(regionData);

  // Format growth column
  const regionRange = XLSX.utils.decode_range(regionSheet['!ref'] || 'A1');
  for (let row = 1; row <= regionRange.e.r; row++) {
    const growthCell = XLSX.utils.encode_cell({ r: row, c: 2 });
    if (regionSheet[growthCell]) {
      regionSheet[growthCell].z = '0.00%';
    }
  }

  XLSX.utils.book_append_sheet(workbook, regionSheet, 'Users by Region');

  // Sheet 5: Traffic Sources
  const trafficData = [
    ['Source', 'Value', 'Percentage'],
    ...data.trafficSources.map((item) => [item.source, item.value, item.percentage / 100]),
  ];
  const trafficSheet = XLSX.utils.aoa_to_sheet(trafficData);

  // Format percentage column
  const trafficRange = XLSX.utils.decode_range(trafficSheet['!ref'] || 'A1');
  for (let row = 1; row <= trafficRange.e.r; row++) {
    const percentCell = XLSX.utils.encode_cell({ r: row, c: 2 });
    if (trafficSheet[percentCell]) {
      trafficSheet[percentCell].z = '0.00%';
    }
  }

  XLSX.utils.book_append_sheet(workbook, trafficSheet, 'Traffic Sources');

  // Sheet 6: Growth Trend
  const growthData = [
    ['Date', 'Value', 'Target'],
    ...data.growthTrend.map((item) => [item.date, item.value, item.target || '']),
  ];
  const growthSheet = XLSX.utils.aoa_to_sheet(growthData);
  XLSX.utils.book_append_sheet(workbook, growthSheet, 'Growth Trend');

  // Generate Excel file
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `dashboard-export-${new Date().toISOString().split('T')[0]}.xlsx`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
