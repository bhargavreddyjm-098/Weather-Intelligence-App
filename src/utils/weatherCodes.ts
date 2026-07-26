import { WeatherCodeInfo } from '../types';

/**
 * WMO Weather Interpretation Codes (WW) mapping for Open-Meteo API
 * Reference: https://open-meteo.com/en/docs
 */
export const WMO_WEATHER_CODES: Record<number, WeatherCodeInfo> = {
  0: {
    code: 0,
    label: 'Clear Sky',
    category: 'sunny',
    iconName: 'Sun',
    bgGradient: 'from-amber-400 to-orange-500',
  },
  1: {
    code: 1,
    label: 'Mainly Clear',
    category: 'sunny',
    iconName: 'SunDim',
    bgGradient: 'from-sky-400 to-amber-300',
  },
  2: {
    code: 2,
    label: 'Partly Cloudy',
    category: 'cloudy',
    iconName: 'CloudSun',
    bgGradient: 'from-sky-400 to-slate-400',
  },
  3: {
    code: 3,
    label: 'Overcast',
    category: 'cloudy',
    iconName: 'Cloud',
    bgGradient: 'from-slate-400 to-slate-600',
  },
  45: {
    code: 45,
    label: 'Foggy',
    category: 'fog',
    iconName: 'CloudFog',
    bgGradient: 'from-slate-300 to-slate-500',
  },
  48: {
    code: 48,
    label: 'Depositing Rime Fog',
    category: 'fog',
    iconName: 'CloudFog',
    bgGradient: 'from-slate-300 to-indigo-300',
  },
  51: {
    code: 51,
    label: 'Light Drizzle',
    category: 'rain',
    iconName: 'CloudDrizzle',
    bgGradient: 'from-blue-300 to-sky-500',
  },
  53: {
    code: 53,
    label: 'Moderate Drizzle',
    category: 'rain',
    iconName: 'CloudDrizzle',
    bgGradient: 'from-blue-400 to-sky-600',
  },
  55: {
    code: 55,
    label: 'Dense Drizzle',
    category: 'rain',
    iconName: 'CloudRain',
    bgGradient: 'from-blue-500 to-indigo-600',
  },
  56: {
    code: 56,
    label: 'Light Freezing Drizzle',
    category: 'snow',
    iconName: 'CloudSnow',
    bgGradient: 'from-cyan-400 to-blue-600',
  },
  57: {
    code: 57,
    label: 'Dense Freezing Drizzle',
    category: 'snow',
    iconName: 'CloudSnow',
    bgGradient: 'from-cyan-500 to-indigo-700',
  },
  61: {
    code: 61,
    label: 'Slight Rain',
    category: 'rain',
    iconName: 'CloudRain',
    bgGradient: 'from-sky-500 to-blue-600',
  },
  63: {
    code: 63,
    label: 'Moderate Rain',
    category: 'rain',
    iconName: 'CloudRain',
    bgGradient: 'from-blue-600 to-sky-700',
  },
  65: {
    code: 65,
    label: 'Heavy Rain',
    category: 'rain',
    iconName: 'CloudRainWind',
    bgGradient: 'from-blue-700 to-slate-800',
  },
  66: {
    code: 66,
    label: 'Light Freezing Rain',
    category: 'rain',
    iconName: 'CloudSnow',
    bgGradient: 'from-cyan-500 to-blue-700',
  },
  67: {
    code: 67,
    label: 'Heavy Freezing Rain',
    category: 'rain',
    iconName: 'CloudSnow',
    bgGradient: 'from-indigo-600 to-slate-800',
  },
  71: {
    code: 71,
    label: 'Slight Snow Fall',
    category: 'snow',
    iconName: 'Snowflake',
    bgGradient: 'from-sky-200 to-indigo-400',
  },
  73: {
    code: 73,
    label: 'Moderate Snow Fall',
    category: 'snow',
    iconName: 'Snowflake',
    bgGradient: 'from-cyan-300 to-blue-500',
  },
  75: {
    code: 75,
    label: 'Heavy Snow Fall',
    category: 'snow',
    iconName: 'Snowflake',
    bgGradient: 'from-blue-400 to-indigo-700',
  },
  77: {
    code: 77,
    label: 'Snow Grains',
    category: 'snow',
    iconName: 'Snowflake',
    bgGradient: 'from-sky-300 to-blue-400',
  },
  80: {
    code: 80,
    label: 'Slight Rain Showers',
    category: 'rain',
    iconName: 'CloudRain',
    bgGradient: 'from-sky-400 to-blue-600',
  },
  81: {
    code: 81,
    label: 'Moderate Rain Showers',
    category: 'rain',
    iconName: 'CloudRain',
    bgGradient: 'from-blue-500 to-indigo-600',
  },
  82: {
    code: 82,
    label: 'Violent Rain Showers',
    category: 'rain',
    iconName: 'CloudRainWind',
    bgGradient: 'from-blue-700 to-slate-900',
  },
  85: {
    code: 85,
    label: 'Slight Snow Showers',
    category: 'snow',
    iconName: 'Snowflake',
    bgGradient: 'from-sky-300 to-indigo-500',
  },
  86: {
    code: 86,
    label: 'Heavy Snow Showers',
    category: 'snow',
    iconName: 'Snowflake',
    bgGradient: 'from-indigo-400 to-slate-800',
  },
  95: {
    code: 95,
    label: 'Thunderstorm',
    category: 'thunderstorm',
    iconName: 'CloudLightning',
    bgGradient: 'from-slate-700 to-purple-900',
  },
  96: {
    code: 96,
    label: 'Thunderstorm with Slight Hail',
    category: 'thunderstorm',
    iconName: 'CloudLightning',
    bgGradient: 'from-slate-800 to-indigo-950',
  },
  99: {
    code: 99,
    label: 'Thunderstorm with Heavy Hail',
    category: 'thunderstorm',
    iconName: 'CloudLightning',
    bgGradient: 'from-slate-900 to-purple-950',
  },
};

export function getWeatherCodeInfo(code: number): WeatherCodeInfo {
  return (
    WMO_WEATHER_CODES[code] || {
      code,
      label: 'Unknown Weather',
      category: 'cloudy',
      iconName: 'Cloud',
      bgGradient: 'from-slate-400 to-slate-600',
    }
  );
}
