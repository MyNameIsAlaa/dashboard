'use client';

import React, { memo } from 'react';
import { DashboardData, FilterOptions } from '@/types';
import { exportToCSV } from '@/utils/exportCSV';
import { exportToExcel } from '@/utils/exportExcel';

interface ExportButtonsProps {
  data: DashboardData;
  filters: FilterOptions;
}

const ExportButtons: React.FC<ExportButtonsProps> = memo(({ data, filters }) => {
  const handleCSVExport = () => {
    exportToCSV(data, filters);
  };

  const handleExcelExport = () => {
    exportToExcel(data, filters);
  };

  return (
    <div className="flex gap-3">
      <button
        onClick={handleCSVExport}
        className="group px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-xl transition-all font-medium shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/30 flex items-center gap-2 hover:scale-105"
      >
        <svg
          className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        CSV
      </button>
      <button
        onClick={handleExcelExport}
        className="group px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl transition-all font-medium shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30 flex items-center gap-2 hover:scale-105"
      >
        <svg
          className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        Excel
      </button>
    </div>
  );
});

ExportButtons.displayName = 'ExportButtons';

export default ExportButtons;
