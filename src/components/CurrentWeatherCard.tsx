import React from 'react';
import {
  Sun,
  SunDim,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  Snowflake,
  CloudLightning,
  Droplets,
  Wind,
  Thermometer,
  CloudRain as RainIcon,
  SunMedium,
  Moon,
  Bookmark,
  BookmarkCheck,
  Calendar,
  Clock,
} from 'lucide-react';
import { GeoCity, WeatherApiResponse, TemperatureUnit, SpeedUnit } from '../types';
import { getWeatherCodeInfo } from '../utils/weatherCodes';
import { formatTemp, formatSpeed, getCountryFlag } from '../utils/formatters';

interface CurrentWeatherCardProps {
  city: GeoCity;
  weather: WeatherApiResponse;
  tempUnit: TemperatureUnit;
  speedUnit: SpeedUnit;
  isSaved: boolean;
  onToggleSave: (city: GeoCity) => void;
}

// Icon mapper helper
export function renderWeatherIcon(iconName: string, className = 'w-12 h-12') {
  switch (iconName) {
    case 'Sun':
      return <Sun className={`${className} text-amber-400`} />;
    case 'SunDim':
      return <SunDim className={`${className} text-amber-300`} />;
    case 'CloudSun':
      return <CloudSun className={`${className} text-sky-400`} />;
    case 'Cloud':
      return <Cloud className={`${className} text-slate-300`} />;
    case 'CloudFog':
      return <CloudFog className={`${className} text-slate-400`} />;
    case 'CloudDrizzle':
      return <CloudDrizzle className={`${className} text-sky-300`} />;
    case 'CloudRain':
      return <CloudRain className={`${className} text-blue-400`} />;
    case 'CloudRainWind':
      return <CloudRainWind className={`${className} text-blue-500`} />;
    case 'CloudSnow':
      return <CloudSnow className={`${className} text-cyan-300`} />;
    case 'Snowflake':
      return <Snowflake className={`${className} text-cyan-200`} />;
    case 'CloudLightning':
      return <CloudLightning className={`${className} text-amber-300`} />;
    default:
      return <CloudSun className={`${className} text-sky-400`} />;
  }
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  city,
  weather,
  tempUnit,
  speedUnit,
  isSaved,
  onToggleSave,
}) => {
  const current = weather.current;
  const weatherInfo = getWeatherCodeInfo(current.weather_code);
  const isDay = current.is_day === 1;

  // Format local date / time if available from API timezone
  const localDateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white relative border border-slate-700/60 transition-all">
      {/* Background Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-sky-500/10 pointer-events-none" />

      <div className="p-6 sm:p-8 relative z-10">
        {/* Header: Location & Day/Night Indicator */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl">{getCountryFlag(city.country_code)}</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {city.name}
              </h2>
              {city.country && (
                <span className="text-sm font-medium text-slate-300 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
                  {city.country}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 mt-2 text-xs sm:text-sm text-slate-300">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-400" /> {localDateStr}
              </span>
              {weather.timezone_abbreviation && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-sky-400" /> {weather.timezone_abbreviation}
                </span>
              )}
            </div>
          </div>

          {/* Right Header Badges: Day/Night Indicator & Favorite Toggle */}
          <div className="flex items-center gap-2">
            {/* Day/Night Badge */}
            <div
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border backdrop-blur-sm ${
                isDay
                  ? 'bg-amber-400/20 text-amber-200 border-amber-400/30'
                  : 'bg-indigo-500/20 text-indigo-200 border-indigo-400/30'
              }`}
            >
              {isDay ? (
                <>
                  <SunMedium className="w-4 h-4 text-amber-300" /> Day
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-300" /> Night
                </>
              )}
            </div>

            {/* Favorite Bookmark */}
            <button
              onClick={() => onToggleSave(city)}
              title={isSaved ? 'Remove from favorites' : 'Save to favorites'}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition text-amber-400"
            >
              {isSaved ? <BookmarkCheck className="w-5 h-5 fill-amber-400" /> : <Bookmark className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Temperature & Main Condition Display */}
        <div className="my-8 flex flex-col sm:flex-row items-center justify-between gap-6 bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
          <div className="flex items-center gap-5">
            <div className="p-3 bg-white/10 rounded-2xl border border-white/10 shadow-inner">
              {renderWeatherIcon(weatherInfo.iconName, 'w-16 h-16 sm:w-20 sm:h-20')}
            </div>
            <div>
              <div className="text-5xl sm:text-7xl font-black tracking-tight text-white flex items-start">
                <span>{formatTemp(current.temperature_2m, tempUnit)}</span>
              </div>
              <div className="text-sm sm:text-base font-semibold text-slate-200 mt-1 flex items-center gap-2">
                <span>{weatherInfo.label}</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-300 flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-amber-400" />
                  Feels like {formatTemp(current.apparent_temperature, tempUnit)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Current Weather Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {/* Humidity */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-400/30">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-medium block">Humidity</span>
              <span className="text-lg font-bold text-white">{current.relative_humidity_2m}%</span>
            </div>
          </div>

          {/* Wind Speed */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-400/30">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-medium block">Wind Speed</span>
              <span className="text-lg font-bold text-white">
                {formatSpeed(current.wind_speed_10m, speedUnit)}
              </span>
            </div>
          </div>

          {/* Rain / Precipitation */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-3 col-span-2 sm:col-span-1">
            <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              <RainIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 font-medium block">Rain / Precipitation</span>
              <span className="text-lg font-bold text-white">
                {current.precipitation || current.rain || 0} mm
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
