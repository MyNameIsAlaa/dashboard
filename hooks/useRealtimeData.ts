'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { DashboardData } from '@/types';
import { generateDashboardData, generateUpdatedData } from '@/utils/generateFakeData';

interface UseRealtimeDataOptions {
  updateInterval?: number; // in milliseconds
  enabled?: boolean;
}

export const useRealtimeData = (options: UseRealtimeDataOptions = {}) => {
  const { updateInterval = 5000, enabled = true } = options;
  
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      const newData = generateDashboardData();
      setData(newData);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateData = useCallback(() => {
    if (!data) return;
    
    try {
      const updatedData = generateUpdatedData(data);
      setData(updatedData);
    } catch (err) {
      console.error('Error updating data:', err);
    }
  }, [data]);

  const refresh = useCallback(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (!enabled || !data) return;

    intervalRef.current = setInterval(() => {
      updateData();
    }, updateInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [enabled, data, updateInterval, updateData]);

  return {
    data,
    isLoading,
    error,
    refresh,
  };
};
