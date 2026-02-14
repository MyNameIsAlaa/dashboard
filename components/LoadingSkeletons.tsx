'use client';

import React from 'react';

export const KPICardSkeleton: React.FC = () => {
  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700/50 p-6 animate-pulse">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 dark:bg-slate-700 rounded-t-2xl" />
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded-lg w-24 mb-2" />
          <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded-lg w-32" />
        </div>
        <div className="h-12 w-12 bg-gray-200 dark:bg-slate-700 rounded-xl" />
      </div>
      <div className="flex items-center gap-2">
        <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded-full w-16" />
        <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-20" />
      </div>
      <div className="mt-4 h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full" />
    </div>
  );
};

export const ChartSkeleton: React.FC = () => {
  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700/50 p-6 animate-pulse">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gray-200 dark:bg-slate-700 rounded-xl" />
        <div>
          <div className="h-5 bg-gray-200 dark:bg-slate-700 rounded-lg w-32 mb-2" />
          <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded w-24" />
        </div>
      </div>
      <div className="h-64 bg-gray-200 dark:bg-slate-700 rounded-xl" />
    </div>
  );
};

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Filters skeleton */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700/50 p-6 animate-pulse">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-200 dark:bg-slate-700 rounded-lg" />
            <div className="h-5 bg-gray-200 dark:bg-slate-700 rounded w-16" />
          </div>
          <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded-xl w-32" />
          <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded-xl w-32" />
          <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded-xl w-32" />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <KPICardSkeleton />
        <KPICardSkeleton />
        <KPICardSkeleton />
        <KPICardSkeleton />
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
    </div>
  );
};
