import React, { useState, useEffect, useCallback } from 'react';
import { GeoCity, WeatherApiResponse, TemperatureUnit, SpeedUnit } from './types';
import { searchCityGeocoding, fetchWeatherForecast, POPULAR_CITIES } from './services/weatherApi';
import { generateRecommendations, calculateActivitySuitability } from './utils/recommendations';

import { Navbar } from './components/Navbar';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { Forecast7Days } from './components/Forecast7Days';
import { WeatherCharts } from './components/WeatherCharts';
import { ActivityRecommendationsCard } from './components/ActivityRecommendationsCard';
import { ErrorDisplay } from './components/ErrorDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { SavedCitiesDrawer } from './components/SavedCitiesDrawer';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<GeoCity | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Preference states
  const [tempUnit, setTempUnit] = useState<TemperatureUnit>(() => {
    return (localStorage.getItem('weather_temp_unit') as TemperatureUnit) || 'C';
  });

  const [speedUnit, setSpeedUnit] = useState<SpeedUnit>(() => {
    return (localStorage.getItem('weather_speed_unit') as SpeedUnit) || 'kmh';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem('weather_dark_mode');
    return stored ? JSON.parse(stored) : false;
  });

  const [savedCities, setSavedCities] = useState<GeoCity[]>(() => {
    try {
      const stored = localStorage.getItem('weather_saved_cities');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  // Apply dark mode class to html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('weather_dark_mode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('weather_temp_unit', tempUnit);
  }, [tempUnit]);

  useEffect(() => {
    localStorage.setItem('weather_speed_unit', speedUnit);
  }, [speedUnit]);

  useEffect(() => {
    localStorage.setItem('weather_saved_cities', JSON.stringify(savedCities));
  }, [savedCities]);

  /**
   * Main function: Fetch weather forecast for a chosen city
   */
  const loadWeatherForCity = useCallback(async (city: GeoCity) => {
    setIsLoading(true);
    setError(null);
    setSelectedCity(city);

    try {
      const forecast = await fetchWeatherForecast(city.latitude, city.longitude);
      setWeatherData(forecast);
    } catch (err: unknown) {
      setWeatherData(null);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to fetch weather data for the selected city.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load: Default to London or top popular city on first mount
  useEffect(() => {
    if (savedCities.length > 0) {
      loadWeatherForCity(savedCities[0]);
    } else {
      loadWeatherForCity(POPULAR_CITIES[0]); // London default
    }
  }, []); // Run once

  // Handle Geolocation trigger
  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setIsLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const geoCity: GeoCity = {
          id: 999999,
          name: 'Your Current Location',
          latitude,
          longitude,
          country: 'Local Device',
          country_code: 'UN',
        };

        await loadWeatherForCity(geoCity);
        setIsLocating(false);
      },
      (geoError) => {
        setIsLocating(false);
        setIsLoading(false);
        if (geoError.code === geoError.PERMISSION_DENIED) {
          setError('Location permission denied. Please search for a city manually.');
        } else {
          setError('Unable to retrieve your location. Please check your browser settings or search manually.');
        }
      },
      { timeout: 10000 }
    );
  };

  // Toggle favorite city
  const handleToggleSaveCity = (city: GeoCity) => {
    setSavedCities((prev) => {
      const exists = prev.some((c) => c.id === city.id || (c.latitude === city.latitude && c.longitude === city.longitude));
      if (exists) {
        return prev.filter((c) => c.id !== city.id && (c.latitude !== city.latitude || c.longitude !== city.longitude));
      } else {
        return [city, ...prev];
      }
    });
  };

  const handleRemoveSavedCity = (cityId: number) => {
    setSavedCities((prev) => prev.filter((c) => c.id !== cityId));
  };

  const handleClear = () => {
    setSelectedCity(null);
    setWeatherData(null);
    setError(null);
  };

  // Toggle speed unit helper
  const handleToggleSpeedUnit = () => {
    if (speedUnit === 'kmh') setSpeedUnit('mph');
    else if (speedUnit === 'mph') setSpeedUnit('ms');
    else setSpeedUnit('kmh');
  };

  // Check if current city is saved
  const isCurrentCitySaved = Boolean(
    selectedCity &&
      savedCities.some(
        (c) => c.id === selectedCity.id || (c.latitude === selectedCity.latitude && c.longitude === selectedCity.longitude)
      )
  );

  // Recommendations and activity suitabilities
  const recommendations = weatherData ? generateRecommendations(weatherData) : [];
  const activities = weatherData ? calculateActivitySuitability(weatherData) : [];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 font-sans pb-16">
      {/* Top Navigation */}
      <Navbar
        tempUnit={tempUnit}
        speedUnit={speedUnit}
        darkMode={darkMode}
        onToggleTempUnit={() => setTempUnit((u) => (u === 'C' ? 'F' : 'C'))}
        onToggleSpeedUnit={handleToggleSpeedUnit}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onRefresh={() => selectedCity && loadWeatherForCity(selectedCity)}
        savedCount={savedCities.length}
        onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
        onUseLocation={handleUseLocation}
        isLocating={isLocating}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        {/* City Search Bar */}
        <SearchBar
          onSelectCity={loadWeatherForCity}
          isLoading={isLoading}
          initialValue={selectedCity ? `${selectedCity.name}${selectedCity.country ? `, ${selectedCity.country}` : ''}` : ''}
          onClear={handleClear}
        />

        {/* Loading Spinner State */}
        {isLoading && <LoadingSpinner />}

        {/* Error Display State */}
        {!isLoading && error && (
          <ErrorDisplay
            message={error}
            onRetry={() => selectedCity && loadWeatherForCity(selectedCity)}
            onClearSearch={handleClear}
          />
        )}

        {/* Main Content Area */}
        {!isLoading && !error && weatherData && selectedCity && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* 1. Current Weather Section */}
            <CurrentWeatherCard
              city={selectedCity}
              weather={weatherData}
              tempUnit={tempUnit}
              speedUnit={speedUnit}
              isSaved={isCurrentCitySaved}
              onToggleSave={handleToggleSaveCity}
            />

            {/* 2. 7-Day Forecast Cards */}
            <Forecast7Days
              daily={weatherData.daily}
              tempUnit={tempUnit}
              speedUnit={speedUnit}
            />

            {/* 3. Analytics & Chart.js Section */}
            <WeatherCharts
              daily={weatherData.daily}
              tempUnit={tempUnit}
              darkMode={darkMode}
            />

            {/* 4. Activity Recommendations */}
            <ActivityRecommendationsCard
              recommendations={recommendations}
              activities={activities}
            />
          </div>
        )}

        {/* Empty Search State if cleared */}
        {!isLoading && !error && !weatherData && (
          <div className="text-center py-16 px-4 max-w-md mx-auto">
            <div className="p-4 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-500 inline-block mb-4">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 1114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">
              Search for any city
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Enter a city name above or select one of the popular city tags to explore weather conditions and 7-day forecasts.
            </p>
          </div>
        )}
      </main>

      {/* Saved Cities Side Drawer */}
      <SavedCitiesDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedCities={savedCities}
        onSelectCity={loadWeatherForCity}
        onRemoveCity={handleRemoveSavedCity}
      />
    </div>
  );
}
