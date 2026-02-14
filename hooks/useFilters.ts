'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { FilterOptions, DateRange, DashboardData } from '@/types';

const DATE_RANGES: DateRange[] = [
  {
    start: new Date(new Date().setDate(new Date().getDate() - 7)),
    end: new Date(),
    label: 'Last 7 Days',
  },
  {
    start: new Date(new Date().setDate(new Date().getDate() - 30)),
    end: new Date(),
    label: 'Last 30 Days',
  },
  {
    start: new Date(new Date().setDate(new Date().getDate() - 90)),
    end: new Date(),
    label: 'Last 90 Days',
  },
];

export const useFilters = (initialData: DashboardData | null) => {
  const [filters, setFilters] = useState<FilterOptions>({
    dateRange: DATE_RANGES[1], // Default to last 30 days
    region: null,
    trafficSource: null,
  });

  const [debouncedFilters, setDebouncedFilters] = useState<FilterOptions>(filters);

  // Debounce filter changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
    }, 300);

    return () => clearTimeout(timer);
  }, [filters]);

  const updateDateRange = useCallback((range: DateRange) => {
    setFilters((prev) => ({ ...prev, dateRange: range }));
  }, []);

  const updateRegion = useCallback((region: string | null) => {
    setFilters((prev) => ({ ...prev, region }));
  }, []);

  const updateTrafficSource = useCallback((trafficSource: string | null) => {
    setFilters((prev) => ({ ...prev, trafficSource }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      dateRange: DATE_RANGES[1],
      region: null,
      trafficSource: null,
    });
  }, []);

  // Filter data based on current filters
  const filteredData = useMemo(() => {
    if (!initialData) return null;

    const filtered = { ...initialData };

    // Filter revenue data by date range
    if (debouncedFilters.dateRange) {
      const startDate = debouncedFilters.dateRange.start.toISOString().split('T')[0];
      const endDate = debouncedFilters.dateRange.end.toISOString().split('T')[0];
      
      filtered.revenueData = initialData.revenueData.filter((item) => {
        return item.date >= startDate && item.date <= endDate;
      });

      filtered.growthTrend = initialData.growthTrend.filter((item) => {
        return item.date >= startDate && item.date <= endDate;
      });
    }

    // Filter users by region
    if (debouncedFilters.region) {
      filtered.usersByRegion = initialData.usersByRegion.filter(
        (item) => item.region === debouncedFilters.region
      );
    }

    // Filter traffic sources
    if (debouncedFilters.trafficSource) {
      filtered.trafficSources = initialData.trafficSources.filter(
        (item) => item.source === debouncedFilters.trafficSource
      );
    }

    return filtered;
  }, [initialData, debouncedFilters]);

  // Get available options for filters
  const availableRegions = useMemo(() => {
    if (!initialData) return [];
    return initialData.usersByRegion.map((item) => item.region);
  }, [initialData]);

  const availableTrafficSources = useMemo(() => {
    if (!initialData) return [];
    return initialData.trafficSources.map((item) => item.source);
  }, [initialData]);

  return {
    filters,
    debouncedFilters,
    filteredData,
    updateDateRange,
    updateRegion,
    updateTrafficSource,
    resetFilters,
    availableRegions,
    availableTrafficSources,
    dateRanges: DATE_RANGES,
  };
};
