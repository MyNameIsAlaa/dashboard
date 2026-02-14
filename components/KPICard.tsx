'use client';

import React, { useEffect, useState, memo } from 'react';
import { KPIMetric } from '@/types';

interface KPICardProps {
  metric: KPIMetric;
  index: number;
}

const GRADIENT_CLASSES = [
  'from-violet-600 to-indigo-600',
  'from-cyan-500 to-blue-600',
  'from-emerald-500 to-teal-600',
  'from-rose-500 to-pink-600',
];

const ICON_BG_CLASSES = [
  'bg-violet-500/20',
  'bg-cyan-500/20',
  'bg-emerald-500/20',
  'bg-rose-500/20',
];

const KPICard: React.FC<KPICardProps> = memo(({ metric, index }) => {
  const [animatedValue, setAnimatedValue] = useState(metric.previousValue);

  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const stepValue = (metric.value - animatedValue) / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setAnimatedValue(metric.value);
        clearInterval(timer);
      } else {
        setAnimatedValue((prev) => prev + stepValue);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [metric.value, animatedValue]);

  const formatValue = (value: number): string => {
    switch (metric.format) {
      case 'currency':
        return `$${value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
      case 'percentage':
        return `${value.toFixed(2)}%`;
      case 'number':
      default:
        return value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    }
  };

  const isPositive = metric.id === 'churn' ? metric.trend === 'down' : metric.trend === 'up';
  const gradientClass = GRADIENT_CLASSES[index % GRADIENT_CLASSES.length];
  const iconBgClass = ICON_BG_CLASSES[index % ICON_BG_CLASSES.length];

  const getIcon = () => {
    switch (metric.id) {
      case 'revenue':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'users':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      case 'conversion':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        );
      case 'churn':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800/50 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border border-gray-100 dark:border-slate-700/50">
      {/* Gradient accent top */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradientClass}`} />
      
      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer pointer-events-none" />

      <div className="p-6 relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
              {metric.label}
            </p>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              {formatValue(animatedValue)}
            </h3>
          </div>
          
          {/* Icon with gradient background */}
          <div className={`p-3 rounded-xl ${iconBgClass}`}>
            <div className={`bg-gradient-to-br ${gradientClass} bg-clip-text text-transparent`}>
              <div className="text-gray-700 dark:text-gray-200">
                {getIcon()}
              </div>
            </div>
          </div>
        </div>

        {/* Trend indicator */}
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
            isPositive 
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
              : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
          }`}>
            {metric.trend === 'up' ? (
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
            {Math.abs(metric.changePercentage).toFixed(1)}%
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            vs last period
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-1.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${gradientClass} rounded-full transition-all duration-1000`}
            style={{ width: `${Math.min(100, (metric.value / (metric.previousValue * 1.5)) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
});

KPICard.displayName = 'KPICard';

export default KPICard;
