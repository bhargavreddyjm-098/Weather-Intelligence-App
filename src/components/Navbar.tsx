import React from 'react';
import { Sun, Moon, CloudSun, RefreshCw, Bookmark, Compass } from 'lucide-react';
import { TemperatureUnit, SpeedUnit } from '../types';

interface NavbarProps {
  tempUnit: TemperatureUnit;
  speedUnit: SpeedUnit;
  darkMode: boolean;
  onToggleTempUnit: () => void;
  onToggleSpeedUnit: () => void;
  onToggleDarkMode: () => void;
  onRefresh: () => void;
  savedCount: number;
  onOpenSavedDrawer: () => void;
  onUseLocation: () => void;
  isLocating?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  tempUnit,
  speedUnit,
  darkMode,
  onToggleTempUnit,
  onToggleSpeedUnit,
  onToggleDarkMode,
  onRefresh,
  savedCount,
  onOpenSavedDrawer,
  onUseLocation,
  isLocating = false,
}) => {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/20 flex items-center justify-center">
            <CloudSun className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 dark:from-blue-400 dark:via-sky-300 dark:to-indigo-300 bg-clip-text text-transparent tracking-tight">
              Weather Intelligence
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
              Real-time weather analytics & planning recommendations
            </p>
          </div>
        </div>

        {/* Controls Header */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Use My Geolocation */}
          <button
            onClick={onUseLocation}
            disabled={isLocating}
            title="Locate my current position"
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700 transition flex items-center gap-1.5"
          >
            <Compass className={`w-4 h-4 ${isLocating ? 'animate-spin text-blue-500' : 'text-blue-500'}`} />
            <span className="hidden md:inline">{isLocating ? 'Locating...' : 'My Location'}</span>
          </button>

          {/* Favorites/Saved Cities Toggle */}
          <button
            onClick={onOpenSavedDrawer}
            title="Saved Locations"
            className="relative p-2 rounded-xl text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition border border-slate-200 dark:border-slate-700"
          >
            <Bookmark className="w-4 h-4 text-amber-500" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>

          {/* Temperature Unit Toggle */}
          <button
            onClick={onToggleTempUnit}
            title="Toggle °C / °F"
            className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-slate-700 hover:bg-blue-100 dark:hover:bg-slate-700 transition"
          >
            °{tempUnit}
          </button>

          {/* Speed Unit Toggle */}
          <button
            onClick={onToggleSpeedUnit}
            title="Toggle Speed Unit (km/h, mph, m/s)"
            className="hidden sm:inline-flex px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            {speedUnit}
          </button>

          {/* Manual Refresh */}
          <button
            onClick={onRefresh}
            title="Refresh weather data"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition border border-slate-200 dark:border-slate-700"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-xl text-slate-700 dark:text-amber-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition border border-slate-200 dark:border-slate-700"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};
