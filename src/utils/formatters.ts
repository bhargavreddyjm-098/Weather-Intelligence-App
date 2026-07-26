import { TemperatureUnit, SpeedUnit } from '../types';

/**
 * Convert temperature from Celsius to chosen unit (°C or °F)
 */
export function convertTemp(celsius: number, unit: TemperatureUnit): number {
  if (unit === 'F') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}

/**
 * Format temperature with unit symbol
 */
export function formatTemp(celsius: number, unit: TemperatureUnit): string {
  const converted = convertTemp(celsius, unit);
  return `${converted}°${unit}`;
}

/**
 * Convert wind speed from km/h to chosen unit (kmh, mph, ms)
 */
export function convertSpeed(kmh: number, unit: SpeedUnit): number {
  if (unit === 'mph') {
    return Math.round(kmh * 0.621371);
  }
  if (unit === 'ms') {
    return Math.round((kmh / 3.6) * 10) / 10;
  }
  return Math.round(kmh);
}

/**
 * Format wind speed with unit symbol
 */
export function formatSpeed(kmh: number, unit: SpeedUnit): string {
  const converted = convertSpeed(kmh, unit);
  const unitLabel = unit === 'kmh' ? 'km/h' : unit === 'mph' ? 'mph' : 'm/s';
  return `${converted} ${unitLabel}`;
}

/**
 * Get friendly day name from ISO date string (YYYY-MM-DD)
 */
export function getDayName(dateStr: string, isFirstDay = false): string {
  if (isFirstDay) return 'Today';
  
  const date = new Date(dateStr + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffTime = date.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 3600 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';

  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

/**
 * Format full date e.g. "Monday, Jul 27"
 */
export function formatDateLong(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Get Country flag emoji from ISO 2-letter country code
 */
export function getCountryFlag(countryCode?: string): string {
  if (!countryCode || countryCode.length !== 2) return '🌐';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}
