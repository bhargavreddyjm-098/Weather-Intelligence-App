import React from 'react';
import { DailyWeatherData, TemperatureUnit, SpeedUnit } from '../types';
import { getWeatherCodeInfo } from '../utils/weatherCodes';
import { formatTemp, formatSpeed, getDayName, formatDateLong } from '../utils/formatters';
import { renderWeatherIcon } from './CurrentWeatherCard';
import { Calendar, Wind, CloudRain, ArrowUp, ArrowDown } from 'lucide-react';

interface Forecast7DaysProps {
  daily: DailyWeatherData;
  tempUnit: TemperatureUnit;
  speedUnit: SpeedUnit;
}

export const Forecast7Days: React.FC<Forecast7DaysProps> = ({
  daily,
  tempUnit,
  speedUnit,
}) => {
  if (!daily || !daily.time || daily.time.length === 0) {
    return null;
  }

  return (
    <section className="w-full max-w-6xl mx-auto my-8">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          7-Day Weather Forecast
        </h3>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
          Open-Meteo Multi-Day Model
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {daily.time.slice(0, 7).map((dateStr, index) => {
          const code = daily.weather_code[index];
          const maxTemp = daily.temperature_2m_max[index];
          const minTemp = daily.temperature_2m_min[index];
          const maxWind = daily.wind_speed_10m_max[index];
          const rainSum = daily.precipitation_sum[index];

          const weatherInfo = getWeatherCodeInfo(code);
          const dayName = getDayName(dateStr, index === 0);
          const fullDate = formatDateLong(dateStr);

          return (
            <div
              key={dateStr}
              className={`p-4 rounded-2xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between ${
                index === 0
                  ? 'bg-blue-600/10 dark:bg-blue-500/10 border-blue-300 dark:border-blue-500/40 ring-1 ring-blue-500/30'
                  : 'bg-white dark:bg-slate-800 border-slate-200/80 dark:border-slate-700/80 shadow-sm'
              }`}
            >
              {/* Card Header: Day & Date */}
              <div className="text-center border-b border-slate-100 dark:border-slate-700/50 pb-2">
                <span className="block text-base font-bold text-slate-800 dark:text-slate-100">
                  {dayName}
                </span>
                <span className="block text-[11px] text-slate-400 dark:text-slate-400 font-medium">
                  {fullDate}
                </span>
              </div>

              {/* Weather Icon & Condition Label */}
              <div className="my-3 text-center flex flex-col items-center">
                <div className="my-1 transition-transform group-hover:scale-110">
                  {renderWeatherIcon(weatherInfo.iconName, 'w-10 h-10')}
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 line-clamp-1">
                  {weatherInfo.label}
                </span>
              </div>

              {/* Temperatures: Max & Min */}
              <div className="bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 mb-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                  <span className="flex items-center gap-0.5 text-red-500 dark:text-red-400">
                    <ArrowUp className="w-3 h-3" />
                    {formatTemp(maxTemp, tempUnit)}
                  </span>
                  <span className="flex items-center gap-0.5 text-blue-500 dark:text-blue-400">
                    <ArrowDown className="w-3 h-3" />
                    {formatTemp(minTemp, tempUnit)}
                  </span>
                </div>
              </div>

              {/* Secondary Specs: Wind & Rain */}
              <div className="space-y-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Wind className="w-3 h-3 text-sky-500" /> Wind
                  </span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {formatSpeed(maxWind, speedUnit)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <CloudRain className="w-3 h-3 text-indigo-500" /> Rain
                  </span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {rainSum} mm
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
