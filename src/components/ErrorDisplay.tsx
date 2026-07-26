import React from 'react';
import { AlertCircle, RefreshCw, SearchX, WifiOff, MapPinOff } from 'lucide-react';

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
  onClearSearch?: () => void;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  message,
  onRetry,
  onClearSearch,
}) => {
  const isNetworkError = message.toLowerCase().includes('network') || message.toLowerCase().includes('fetch');
  const isNotFoundError = message.toLowerCase().includes('no city found') || message.toLowerCase().includes('matching');

  return (
    <div className="w-full max-w-2xl mx-auto my-8 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-rose-200 dark:border-rose-900/50 shadow-xl shadow-rose-500/5 text-center">
      <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/80 mb-4">
        {isNetworkError ? (
          <WifiOff className="w-8 h-8 animate-bounce" />
        ) : isNotFoundError ? (
          <MapPinOff className="w-8 h-8" />
        ) : (
          <AlertCircle className="w-8 h-8" />
        )}
      </div>

      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
        {isNotFoundError
          ? 'City Not Found'
          : isNetworkError
          ? 'Connection Issue'
          : 'Unable to Load Weather Data'}
      </h3>

      <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-6 leading-relaxed">
        {message}
      </p>

      {/* Helpful Tips */}
      <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 text-left text-xs text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto space-y-1.5">
        <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
          Troubleshooting Suggestions:
        </span>
        <li className="list-disc list-inside">Check for typos in the city name (e.g. "London", "Tokyo").</li>
        <li className="list-disc list-inside">Try adding the country name (e.g. "Paris, France").</li>
        <li className="list-disc list-inside">Ensure your device is connected to the internet.</li>
      </div>

      <div className="flex items-center justify-center gap-3">
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-blue-500/20 transition flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </button>
        )}

        {onClearSearch && (
          <button
            onClick={onClearSearch}
            className="px-5 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold text-sm rounded-xl transition flex items-center gap-2"
          >
            <SearchX className="w-4 h-4" /> Reset Search
          </button>
        )}
      </div>
    </div>
  );
};
