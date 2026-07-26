import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { DailyWeatherData, TemperatureUnit } from '../types';
import { convertTemp, getDayName } from '../utils/formatters';
import { BarChart3, TrendingUp, CloudRain, Layers } from 'lucide-react';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface WeatherChartsProps {
  daily: DailyWeatherData;
  tempUnit: TemperatureUnit;
  darkMode: boolean;
}

export const WeatherCharts: React.FC<WeatherChartsProps> = ({
  daily,
  tempUnit,
  darkMode,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'max' | 'min' | 'rain'>('all');

  if (!daily || !daily.time || daily.time.length === 0) {
    return null;
  }

  const labels = daily.time.slice(0, 7).map((dateStr, idx) => getDayName(dateStr, idx === 0));

  const maxTemps = daily.temperature_2m_max.slice(0, 7).map((t) => convertTemp(t, tempUnit));
  const minTemps = daily.temperature_2m_min.slice(0, 7).map((t) => convertTemp(t, tempUnit));
  const rainSums = daily.precipitation_sum.slice(0, 7);

  const gridColor = darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
  const textColor = darkMode ? '#94a3b8' : '#64748b';

  // Common options
  const lineOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: textColor,
          font: { family: 'sans-serif', size: 12, weight: 'bold' },
        },
      },
      tooltip: {
        backgroundColor: darkMode ? '#1e293b' : '#ffffff',
        titleColor: darkMode ? '#f8fafc' : '#0f172a',
        bodyColor: darkMode ? '#cbd5e1' : '#334155',
        borderColor: darkMode ? '#334155' : '#e2e8f0',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
      },
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { size: 11, weight: 'bold' } },
      },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { size: 11 } },
      },
    },
  };

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: textColor,
          font: { family: 'sans-serif', size: 12, weight: 'bold' },
        },
      },
      tooltip: {
        backgroundColor: darkMode ? '#1e293b' : '#ffffff',
        titleColor: darkMode ? '#f8fafc' : '#0f172a',
        bodyColor: darkMode ? '#cbd5e1' : '#334155',
        borderColor: darkMode ? '#334155' : '#e2e8f0',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
      },
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { size: 11, weight: 'bold' } },
      },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { size: 11 } },
      },
    },
  };

  // 1. Daily Maximum Temperature Data
  const maxTempChartData = {
    labels,
    datasets: [
      {
        label: `Daily Max Temperature (°${tempUnit})`,
        data: maxTemps,
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.15)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#ef4444',
        pointBorderColor: '#ffffff',
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  // 2. Daily Minimum Temperature Data
  const minTempChartData = {
    labels,
    datasets: [
      {
        label: `Daily Min Temperature (°${tempUnit})`,
        data: minTemps,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#ffffff',
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  // 3. Rain Forecast Data
  const rainChartData = {
    labels,
    datasets: [
      {
        label: 'Precipitation Sum (mm)',
        data: rainSums,
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        borderColor: '#6366f1',
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  return (
    <section className="w-full max-w-6xl mx-auto my-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 px-2">
        <div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Weather Analytics & Trend Charts
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Chart.js visualizations for temperature trends and rainfall accumulation
          </p>
        </div>

        {/* View Mode Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'all'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <span className="flex items-center gap-1">
              <Layers className="w-3.5 h-3.5" /> All Charts
            </span>
          </button>
          <button
            onClick={() => setActiveTab('max')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'max'
                ? 'bg-white dark:bg-slate-700 text-red-600 dark:text-red-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Max Temp
          </button>
          <button
            onClick={() => setActiveTab('min')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'min'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Min Temp
          </button>
          <button
            onClick={() => setActiveTab('rain')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'rain'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Rain Sum
          </button>
        </div>
      </div>

      {/* Chart Containers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Chart 1: Daily Maximum Temperature */}
        {(activeTab === 'all' || activeTab === 'max') && (
          <div
            className={`bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm transition ${
              activeTab === 'max' ? 'md:col-span-2 lg:col-span-3 h-80' : 'h-72'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-red-500" />
                1. Daily Maximum Temperature
              </h4>
              <span className="text-[11px] font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 px-2 py-0.5 rounded-md border border-red-200 dark:border-red-900">
                Peak Heat
              </span>
            </div>
            <div className="h-52 w-full">
              <Line data={maxTempChartData} options={lineOptions} />
            </div>
          </div>
        )}

        {/* Chart 2: Daily Minimum Temperature */}
        {(activeTab === 'all' || activeTab === 'min') && (
          <div
            className={`bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm transition ${
              activeTab === 'min' ? 'md:col-span-2 lg:col-span-3 h-80' : 'h-72'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-blue-500" />
                2. Daily Minimum Temperature
              </h4>
              <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-900">
                Coolest Point
              </span>
            </div>
            <div className="h-52 w-full">
              <Line data={minTempChartData} options={lineOptions} />
            </div>
          </div>
        )}

        {/* Chart 3: Rain Forecast */}
        {(activeTab === 'all' || activeTab === 'rain') && (
          <div
            className={`bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm transition ${
              activeTab === 'rain' ? 'md:col-span-2 lg:col-span-3 h-80' : 'h-72'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <CloudRain className="w-4 h-4 text-indigo-500" />
                3. Rain Forecast (mm)
              </h4>
              <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-md border border-indigo-200 dark:border-indigo-900">
                Precipitation
              </span>
            </div>
            <div className="h-52 w-full">
              <Bar data={rainChartData} options={barOptions} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
