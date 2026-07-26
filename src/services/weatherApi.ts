import { GeoCity, GeocodingResponse, WeatherApiResponse } from '../types';

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export const POPULAR_CITIES: GeoCity[] = [
  { id: 2643743, name: 'London', latitude: 51.5085, longitude: -0.1257, country: 'United Kingdom', country_code: 'GB' },
  { id: 5128581, name: 'New York', latitude: 40.7143, longitude: -74.006, country: 'United States', country_code: 'US' },
  { id: 1850147, name: 'Tokyo', latitude: 35.6895, longitude: 139.6917, country: 'Japan', country_code: 'JP' },
  { id: 2988507, name: 'Paris', latitude: 48.8534, longitude: 2.3488, country: 'France', country_code: 'FR' },
  { id: 2147714, name: 'Sydney', latitude: -33.8678, longitude: 151.2073, country: 'Australia', country_code: 'AU' },
  { id: 292223, name: 'Dubai', latitude: 25.2582, longitude: 55.3047, country: 'United Arab Emirates', country_code: 'AE' },
  { id: 1275339, name: 'Mumbai', latitude: 19.0728, longitude: 72.8826, country: 'India', country_code: 'IN' },
  { id: 1880252, name: 'Singapore', latitude: 1.2897, longitude: 103.8501, country: 'Singapore', country_code: 'SG' },
];

/**
 * Step 1: Geocoding Search API
 * Converts city name query into a list of matching cities with coordinates.
 */
export async function searchCityGeocoding(cityName: string, count = 8): Promise<GeoCity[]> {
  const trimmed = cityName.trim();
  if (!trimmed) {
    throw new Error('Please enter a city name to search.');
  }

  const url = `${GEOCODING_BASE_URL}?name=${encodeURIComponent(trimmed)}&count=${count}&language=en&format=json`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding server error (${response.status})`);
    }
    const data: GeocodingResponse = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error(`No city found matching "${trimmed}". Please check the spelling.`);
    }

    return data.results;
  } catch (err: unknown) {
    if (err instanceof Error) {
      if (err.name === 'TypeError' && err.message.includes('fetch')) {
        throw new Error('Network connection issue. Please check your internet connection.');
      }
      throw err;
    }
    throw new Error('An unexpected error occurred while looking up the city.');
  }
}

/**
 * Step 3: Call Forecast API with latitude and longitude
 */
export async function fetchWeatherForecast(lat: number, lon: number): Promise<WeatherApiResponse> {
  const currentParams = [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'precipitation',
    'rain',
    'weather_code',
    'wind_speed_10m',
  ].join(',');

  const dailyParams = [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'precipitation_sum',
    'wind_speed_10m_max',
  ].join(',');

  const url = `${FORECAST_BASE_URL}?latitude=${lat}&longitude=${lon}&current=${currentParams}&daily=${dailyParams}&timezone=auto`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Forecast service error (${response.status})`);
    }
    const data: WeatherApiResponse = await response.json();
    return data;
  } catch (err: unknown) {
    if (err instanceof Error) {
      if (err.name === 'TypeError' && err.message.includes('fetch')) {
        throw new Error('Network failure while fetching forecast data.');
      }
      throw err;
    }
    throw new Error('Failed to retrieve weather forecast.');
  }
}
