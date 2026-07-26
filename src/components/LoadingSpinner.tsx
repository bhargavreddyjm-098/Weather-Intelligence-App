import React from 'react';
import { CloudSun } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = 'Fetching weather intelligence & forecasts...',
}) => {
  return (
    <div className="w-full max-w-md mx-auto my-12 p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl text-center flex flex-col items-center justify-center">
      <div className="relative mb-5">
        <div className="w-16 h-16 border-4 border-blue-200 dark:border-slate-700 border-t-blue-600 rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <CloudSun className="w-7 h-7 text-blue-500 animate-pulse" />
        </div>
      </div>

      <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-1">
        Loading Weather Intelligence
      </h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
        {message}
      </p>
    </div>
  );
};
