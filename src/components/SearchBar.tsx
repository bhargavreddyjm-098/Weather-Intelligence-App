import React, { useState, useEffect, useRef } from 'react';
import { Search, X, MapPin, History, Sparkles } from 'lucide-react';
import { GeoCity } from '../types';
import { searchCityGeocoding, POPULAR_CITIES } from '../services/weatherApi';
import { getCountryFlag } from '../utils/formatters';

interface SearchBarProps {
  onSelectCity: (city: GeoCity) => void;
  isLoading: boolean;
  initialValue?: string;
  onClear: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectCity,
  isLoading,
  initialValue = '',
  onClear,
}) => {
  const [query, setQuery] = useState(initialValue);
  const [suggestions, setSuggestions] = useState<GeoCity[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSearchingSuggestions, setIsSearchingSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState<GeoCity[]>(() => {
    try {
      const stored = localStorage.getItem('weather_recent_searches');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync initial query if provided
  useEffect(() => {
    if (initialValue) {
      setQuery(initialValue);
    }
  }, [initialValue]);

  // Click outside listener for suggestions dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced geocoding suggestions lookup
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setIsSearchingSuggestions(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearchingSuggestions(true);
      try {
        const results = await searchCityGeocoding(trimmed, 6);
        setSuggestions(results);
        setShowDropdown(true);
      } catch {
        setSuggestions([]);
      } finally {
        setIsSearchingSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Save to recent searches
  const saveRecentSearch = (city: GeoCity) => {
    try {
      const updated = [city, ...recentSearches.filter((c) => c.id !== city.id)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('weather_recent_searches', JSON.stringify(updated));
    } catch {
      // Ignore localStorage errors
    }
  };

  // Handle explicit form submission or clicking Search Button
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowDropdown(false);

    const trimmed = query.trim();
    if (!trimmed) return;

    if (suggestions.length > 0) {
      handleSelect(suggestions[0]);
    } else {
      try {
        const results = await searchCityGeocoding(trimmed, 1);
        if (results.length > 0) {
          handleSelect(results[0]);
        }
      } catch (err: unknown) {
        if (err instanceof Error) {
          // Parent container or error handler will handle empty or invalid search
        }
      }
    }
  };

  const handleSelect = (city: GeoCity) => {
    setQuery(`${city.name}${city.country ? `, ${city.country}` : ''}`);
    setShowDropdown(false);
    saveRecentSearch(city);
    onSelectCity(city);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setShowDropdown(false);
    onClear();
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-4 px-2 sm:px-0">
      <div className="relative" ref={dropdownRef}>
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <div className="relative w-full flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-slate-400 dark:text-slate-500 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => {
                if (suggestions.length > 0 || recentSearches.length > 0) {
                  setShowDropdown(true);
                }
              }}
              placeholder="Search city name (e.g. London, Tokyo, Paris)..."
              className="w-full pl-12 pr-28 py-3.5 sm:py-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-md shadow-slate-200/50 dark:shadow-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm sm:text-base placeholder-slate-400 dark:placeholder-slate-500"
            />

            {/* Clear Button */}
            {query && (
              <button
                type="button"
                onClick={handleClear}
                title="Clear input"
                className="absolute right-24 sm:right-28 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Search Button */}
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="absolute right-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-md shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-1.5"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Auto-complete Suggestions Dropdown */}
        {showDropdown && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl z-50 overflow-hidden max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50">
            {isSearchingSuggestions && (
              <div className="p-3 text-xs text-slate-400 text-center flex items-center justify-center gap-2">
                <div className="w-3.5 h-3.5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                Searching cities...
              </div>
            )}

            {!isSearchingSuggestions && suggestions.length > 0 && (
              <div>
                <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/80">
                  Matching Cities
                </div>
                {suggestions.map((city) => (
                  <button
                    key={`${city.id}-${city.latitude}-${city.longitude}`}
                    onClick={() => handleSelect(city)}
                    className="w-full px-4 py-2.5 text-left hover:bg-blue-50 dark:hover:bg-slate-700/70 transition flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-blue-500 dark:text-blue-400 group-hover:scale-110 transition-transform" />
                      <div>
                        <span className="font-semibold text-sm text-slate-800 dark:text-slate-100">
                          {city.name}
                        </span>
                        {city.admin1 && (
                          <span className="text-xs text-slate-500 dark:text-slate-400 ml-1.5">
                            ({city.admin1})
                          </span>
                        )}
                        <span className="text-xs text-slate-400 dark:text-slate-500 ml-2">
                          {city.country}
                        </span>
                      </div>
                    </div>
                    <span className="text-base">{getCountryFlag(city.country_code)}</span>
                  </button>
                ))}
              </div>
            )}

            {!isSearchingSuggestions && recentSearches.length > 0 && query.trim().length < 2 && (
              <div>
                <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/80 flex items-center gap-1.5">
                  <History className="w-3 h-3" /> Recent Searches
                </div>
                {recentSearches.map((city) => (
                  <button
                    key={`recent-${city.id}`}
                    onClick={() => handleSelect(city)}
                    className="w-full px-4 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition flex items-center justify-between text-xs text-slate-700 dark:text-slate-300"
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {city.name}, {city.country}
                    </span>
                    <span>{getCountryFlag(city.country_code)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick City Chips */}
      <div className="mt-3 flex items-center gap-1.5 flex-wrap">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Popular:
        </span>
        {POPULAR_CITIES.map((city) => (
          <button
            key={city.id}
            onClick={() => handleSelect(city)}
            className="px-2.5 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-slate-700 dark:hover:text-blue-300 transition border border-slate-200/60 dark:border-slate-700/60 flex items-center gap-1"
          >
            <span>{getCountryFlag(city.country_code)}</span>
            <span>{city.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
