import React from 'react';
import { GeoCity } from '../types';
import { X, Trash2, MapPin, ArrowRight } from 'lucide-react';
import { getCountryFlag } from '../utils/formatters';

interface SavedCitiesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedCities: GeoCity[];
  onSelectCity: (city: GeoCity) => void;
  onRemoveCity: (cityId: number) => void;
}

export const SavedCitiesDrawer: React.FC<SavedCitiesDrawerProps> = ({
  isOpen,
  onClose,
  savedCities,
  onSelectCity,
  onRemoveCity,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden backdrop-blur-sm bg-slate-900/40 flex justify-end">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between p-6 animate-in slide-in-from-right duration-300">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Favorite Locations
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {savedCities.length} pinned {savedCities.length === 1 ? 'city' : 'cities'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="mt-4 space-y-2 max-h-[calc(100vh-160px)] overflow-y-auto">
            {savedCities.length === 0 ? (
              <div className="py-12 text-center text-slate-400 dark:text-slate-500">
                <MapPin className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p className="text-sm font-medium">No saved cities yet.</p>
                <p className="text-xs mt-1">
                  Click the bookmark icon on any city card to save it for quick access.
                </p>
              </div>
            ) : (
              savedCities.map((city) => (
                <div
                  key={city.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-300 dark:hover:border-blue-500 transition flex items-center justify-between group"
                >
                  <button
                    onClick={() => {
                      onSelectCity(city);
                      onClose();
                    }}
                    className="flex-1 text-left flex items-center gap-2.5"
                  >
                    <span className="text-xl">{getCountryFlag(city.country_code)}</span>
                    <div>
                      <span className="font-bold text-sm text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                        {city.name}
                      </span>
                      {city.country && (
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          {city.country}
                        </span>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        onSelectCity(city);
                        onClose();
                      }}
                      title="View Weather"
                      className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-lg transition"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onRemoveCity(city.id)}
                      title="Remove"
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            Powered by Open-Meteo REST APIs
          </p>
        </div>
      </div>
    </div>
  );
};
