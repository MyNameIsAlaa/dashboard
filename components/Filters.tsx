'use client';

import React, { memo } from 'react';
import { DateRange } from '@/types';

interface FiltersProps {
  selectedDateRange: DateRange;
  dateRanges: DateRange[];
  onDateRangeChange: (range: DateRange) => void;
  selectedRegion: string | null;
  availableRegions: string[];
  onRegionChange: (region: string | null) => void;
  selectedTrafficSource: string | null;
  availableTrafficSources: string[];
  onTrafficSourceChange: (source: string | null) => void;
  onReset: () => void;
}

const Filters: React.FC<FiltersProps> = memo(({
  selectedDateRange,
  dateRanges,
  onDateRangeChange,
  selectedRegion,
  availableRegions,
  onRegionChange,
  selectedTrafficSource,
  availableTrafficSources,
  onTrafficSourceChange,
  onReset,
}) => {
  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700/50 p-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex items-center gap-2 mr-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </div>
          <span className="font-semibold text-gray-900 dark:text-white">Filters</span>
        </div>

        {/* Date Range Filter */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Date Range
          </label>
          <select
            value={selectedDateRange.label}
            onChange={(e) => {
              const range = dateRanges.find((r) => r.label === e.target.value);
              if (range) onDateRangeChange(range);
            }}
            className="px-4 py-2.5 border-0 rounded-xl bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500 focus:outline-none transition-all cursor-pointer hover:bg-gray-200 dark:hover:bg-slate-600"
          >
            {dateRanges.map((range) => (
              <option key={range.label} value={range.label}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        {/* Region Filter */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Region
          </label>
          <select
            value={selectedRegion || ''}
            onChange={(e) => onRegionChange(e.target.value || null)}
            className="px-4 py-2.5 border-0 rounded-xl bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500 focus:outline-none transition-all cursor-pointer hover:bg-gray-200 dark:hover:bg-slate-600"
          >
            <option value="">All Regions</option>
            {availableRegions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        {/* Traffic Source Filter */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Traffic Source
          </label>
          <select
            value={selectedTrafficSource || ''}
            onChange={(e) => onTrafficSourceChange(e.target.value || null)}
            className="px-4 py-2.5 border-0 rounded-xl bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500 focus:outline-none transition-all cursor-pointer hover:bg-gray-200 dark:hover:bg-slate-600"
          >
            <option value="">All Sources</option>
            {availableTrafficSources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Button */}
        <button
          onClick={onReset}
          className="px-5 py-2.5 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-slate-600 transition-all font-medium flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reset
        </button>
      </div>
    </div>
  );
});

Filters.displayName = 'Filters';

export default Filters;
