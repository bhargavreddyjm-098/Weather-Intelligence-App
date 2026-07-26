import { WeatherApiResponse, Recommendation, ActivitySuitability } from '../types';
import { getWeatherCodeInfo } from './weatherCodes';

/**
 * Pure rule-based recommendation generator based on weather metrics.
 * Strictly non-AI, deterministic logic.
 */
export function generateRecommendations(data: WeatherApiResponse): Recommendation[] {
  const current = data.current;
  const tempC = current.temperature_2m;
  const rainMm = current.precipitation || current.rain || 0;
  const windKmh = current.wind_speed_10m;
  const humidity = current.relative_humidity_2m;
  const weatherInfo = getWeatherCodeInfo(current.weather_code);

  const recs: Recommendation[] = [];

  // 1. Weather Category Rules (Sunny, Rain, Windy, Cold, Hot, Cloudy)

  // Sunny Rule
  if (weatherInfo.category === 'sunny' || (current.weather_code <= 1 && rainMm === 0)) {
    recs.push({
      id: 'rec-sunny',
      type: 'sunny',
      category: 'Outdoor',
      title: 'Sunny Skies Ahead',
      message: 'Great day for outdoor activities.',
      severity: 'success',
    });
  }

  // Rain Rule
  if (rainMm > 0.1 || weatherInfo.category === 'rain' || weatherInfo.category === 'thunderstorm') {
    recs.push({
      id: 'rec-rain',
      type: 'rain',
      category: 'Equipment',
      title: 'Precipitation Expected',
      message: 'Carry an umbrella.',
      severity: 'warning',
    });
  }

  // Windy Rule
  if (windKmh > 20 || weatherInfo.category === 'windy') {
    recs.push({
      id: 'rec-windy',
      type: 'windy',
      category: 'Equipment',
      title: 'Breezy / Strong Winds',
      message: 'Avoid lightweight outdoor equipment.',
      severity: 'caution',
    });
  }

  // Cold Rule
  if (tempC < 12) {
    recs.push({
      id: 'rec-cold',
      type: 'cold',
      category: 'Clothing',
      title: 'Chilly Temperatures',
      message: 'Wear warm clothing.',
      severity: 'info',
    });
  }

  // Hot Rule
  if (tempC >= 28) {
    recs.push({
      id: 'rec-hot',
      type: 'hot',
      category: 'Health',
      title: 'High Temperature Alert',
      message: 'Stay hydrated.',
      severity: 'warning',
    });
  }

  // Cloudy Rule
  if (weatherInfo.category === 'cloudy' && rainMm === 0 && windKmh <= 20 && tempC >= 12 && tempC < 28) {
    recs.push({
      id: 'rec-cloudy',
      type: 'cloudy',
      category: 'Outdoor',
      title: 'Mild & Overcast',
      message: 'Comfortable weather for walking.',
      severity: 'success',
    });
  }

  // Secondary health/safety rules for completeness

  if (weatherInfo.category === 'thunderstorm') {
    recs.push({
      id: 'rec-thunderstorm',
      type: 'rain',
      category: 'Travel',
      title: 'Thunderstorm Warning',
      message: 'Stay indoors away from high structures and open water.',
      severity: 'warning',
    });
  }

  if (humidity > 85 && tempC > 25) {
    recs.push({
      id: 'rec-humidity',
      type: 'hot',
      category: 'Health',
      title: 'High Humidity',
      message: 'Air feels sticky and warm. Take frequent breaks during workouts.',
      severity: 'info',
    });
  }

  if (current.is_day === 0 && weatherInfo.category === 'sunny' && rainMm === 0) {
    recs.push({
      id: 'rec-night',
      type: 'general',
      category: 'Outdoor',
      title: 'Clear Night Sky',
      message: 'Excellent conditions for evening walks or stargazing.',
      severity: 'info',
    });
  }

  return recs;
}

/**
 * Calculates activity suitability scores (0-100%) and statuses rule-by-rule.
 */
export function calculateActivitySuitability(data: WeatherApiResponse): ActivitySuitability[] {
  const tempC = data.current.temperature_2m;
  const rainMm = data.current.precipitation || data.current.rain || 0;
  const windKmh = data.current.wind_speed_10m;
  const code = data.current.weather_code;
  const weatherInfo = getWeatherCodeInfo(code);

  const activities: ActivitySuitability[] = [];

  // 1. Jogging & Running
  let runScore = 100;
  if (tempC < 5 || tempC > 30) runScore -= 30;
  else if (tempC < 10 || tempC > 26) runScore -= 15;
  if (rainMm > 2) runScore -= 40;
  else if (rainMm > 0) runScore -= 20;
  if (windKmh > 30) runScore -= 30;
  else if (windKmh > 20) runScore -= 15;
  if (weatherInfo.category === 'thunderstorm') runScore = 0;
  runScore = Math.max(0, Math.min(100, runScore));

  activities.push({
    name: 'Running & Jogging',
    icon: 'Footprints',
    score: runScore,
    status: getScoreStatus(runScore),
    reason:
      runScore >= 80
        ? 'Optimal temperature and clear terrain.'
        : rainMm > 0
        ? 'Slippery path due to rain.'
        : tempC > 28
        ? 'Warm temperatures, stay hydrated.'
        : 'Moderate conditions.',
  });

  // 2. Cycling & Biking
  let cycleScore = 100;
  if (windKmh > 25) cycleScore -= 40;
  else if (windKmh > 15) cycleScore -= 20;
  if (rainMm > 1) cycleScore -= 45;
  if (tempC < 5) cycleScore -= 30;
  if (weatherInfo.category === 'thunderstorm') cycleScore = 0;
  cycleScore = Math.max(0, Math.min(100, cycleScore));

  activities.push({
    name: 'Cycling',
    icon: 'Bike',
    score: cycleScore,
    status: getScoreStatus(cycleScore),
    reason:
      windKmh > 20
        ? 'High wind resistance.'
        : rainMm > 0
        ? 'Wet roads, caution advised.'
        : 'Great conditions for riding.',
  });

  // 3. Outdoor Dining & Picnic
  let picnicScore = 100;
  if (rainMm > 0) picnicScore -= 70;
  if (tempC < 15 || tempC > 32) picnicScore -= 40;
  if (windKmh > 20) picnicScore -= 35;
  if (weatherInfo.category === 'cloudy') picnicScore -= 10;
  if (weatherInfo.category === 'thunderstorm') picnicScore = 0;
  picnicScore = Math.max(0, Math.min(100, picnicScore));

  activities.push({
    name: 'Picnic & Outdoor Dining',
    icon: 'Utensils',
    score: picnicScore,
    status: getScoreStatus(picnicScore),
    reason:
      rainMm > 0
        ? 'Rain expected, indoor seating recommended.'
        : windKmh > 20
        ? 'Breezy conditions outdoor.'
        : 'Pleasant weather for dining outside.',
  });

  // 4. Stargazing / Night Walks
  let starScore = 100;
  if (data.current.is_day === 1) starScore = 50; // Daytime penalty for stargazing
  if (weatherInfo.category === 'cloudy' || code >= 3) starScore -= 60;
  if (rainMm > 0) starScore = 0;
  if (tempC < 0) starScore -= 25;
  starScore = Math.max(0, Math.min(100, starScore));

  activities.push({
    name: 'Stargazing & Evening Walks',
    icon: 'Sparkles',
    score: starScore,
    status: getScoreStatus(starScore),
    reason:
      code >= 3
        ? 'Cloud cover limits sky visibility.'
        : rainMm > 0
        ? 'Rain prevents night viewing.'
        : data.current.is_day === 1
        ? 'Wait until sunset for clear viewing.'
        : 'Clear night sky conditions!',
  });

  return activities;
}

function getScoreStatus(score: number): 'Ideal' | 'Good' | 'Moderate' | 'Poor' | 'Unfavorable' {
  if (score >= 85) return 'Ideal';
  if (score >= 70) return 'Good';
  if (score >= 50) return 'Moderate';
  if (score >= 30) return 'Poor';
  return 'Unfavorable';
}
