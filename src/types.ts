export interface GeoCity {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  country?: string;
  admin1?: string;
  admin2?: string;
  timezone?: string;
  population?: number;
}

export interface GeocodingResponse {
  results?: GeoCity[];
  generationtime_ms?: number;
}

export interface CurrentWeatherData {
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation: number;
  rain: number;
  weather_code: number;
  wind_speed_10m: number;
}

export interface CurrentUnits {
  temperature_2m: string;
  relative_humidity_2m: string;
  apparent_temperature: string;
  precipitation: string;
  rain: string;
  wind_speed_10m: string;
}

export interface DailyWeatherData {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_sum: number[];
  wind_speed_10m_max: number[];
}

export interface DailyUnits {
  temperature_2m_max: string;
  temperature_2m_min: string;
  precipitation_sum: string;
  wind_speed_10m_max: string;
}

export interface WeatherApiResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: CurrentUnits;
  current: CurrentWeatherData;
  daily_units: DailyUnits;
  daily: DailyWeatherData;
}

export type TemperatureUnit = 'C' | 'F';
export type SpeedUnit = 'kmh' | 'mph' | 'ms';

export interface WeatherCodeInfo {
  code: number;
  label: string;
  category: 'sunny' | 'cloudy' | 'rain' | 'snow' | 'windy' | 'thunderstorm' | 'fog';
  iconName: string;
  bgGradient: string;
}

export interface Recommendation {
  id: string;
  type: 'sunny' | 'rain' | 'windy' | 'cold' | 'hot' | 'cloudy' | 'general';
  title: string;
  message: string;
  category: 'Outdoor' | 'Clothing' | 'Equipment' | 'Health' | 'Travel';
  severity: 'info' | 'warning' | 'success' | 'caution';
}

export interface ActivitySuitability {
  name: string;
  icon: string;
  score: number; // 0 - 100
  status: 'Ideal' | 'Good' | 'Moderate' | 'Poor' | 'Unfavorable';
  reason: string;
}
