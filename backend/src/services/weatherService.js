import fetch from 'node-fetch';

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

/**
 * In-memory weather cache.
 * Key: `${latitude},${longitude}`
 * Value: { data, expiresAt }
 */
const cache = new Map();

/**
 * Fetches current weather + 5-day daily forecast for a location.
 * Results are cached for 5 minutes.
 *
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<WeatherData>}
 */
export async function getWeather(latitude, longitude) {
  const cacheKey = `${latitude},${longitude}`;
  const cached = cache.get(cacheKey);

  if (cached && cached.expiresAt > Date.now()) {
    return { ...cached.data, fromCache: true };
  }

  const url = new URL(FORECAST_URL);
  url.searchParams.set('latitude', latitude);
  url.searchParams.set('longitude', longitude);
  url.searchParams.set('current', [
    'temperature_2m',
    'relative_humidity_2m',
    'wind_speed_10m',
    'weather_code',
  ].join(','));
  url.searchParams.set('daily', [
    'temperature_2m_max',
    'temperature_2m_min',
    'weather_code',
  ].join(','));
  url.searchParams.set('timezone', 'auto');
  url.searchParams.set('forecast_days', '5');

  let response;
  try {
    response = await fetch(url.toString());
  } catch (err) {
    // Return stale data if available
    if (cached) {
      return { ...cached.data, fromCache: true, stale: true };
    }
    throw new Error(`Weather service unreachable: ${err.message}`);
  }

  if (!response.ok) {
    if (cached) {
      return { ...cached.data, fromCache: true, stale: true };
    }
    throw new Error(`Weather API error: HTTP ${response.status}`);
  }

  const raw = await response.json();
  const data = transformWeatherResponse(raw);

  cache.set(cacheKey, { data, expiresAt: Date.now() + CACHE_TTL_MS });

  return { ...data, fromCache: false };
}

/**
 * Clears the weather cache (useful for testing).
 */
export function clearCache() {
  cache.clear();
}

/**
 * Maps Open-Meteo response into a clean WeatherData object.
 * @param {object} raw
 * @returns {WeatherData}
 */
function transformWeatherResponse(raw) {
  const current = raw.current;
  const daily = raw.daily;

  const forecast = daily.time.map((date, i) => ({
    date,
    tempMax: daily.temperature_2m_max[i],
    tempMin: daily.temperature_2m_min[i],
    weatherCode: daily.weather_code[i],
    description: describeWeatherCode(daily.weather_code[i]),
  }));

  return {
    current: {
      temperature: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      weatherCode: current.weather_code,
      description: describeWeatherCode(current.weather_code),
    },
    forecast,
    fetchedAt: new Date().toISOString(),
  };
}

/**
 * Maps WMO weather interpretation codes to human-readable descriptions.
 * Reference: https://open-meteo.com/en/docs#weathervariables
 * @param {number} code
 * @returns {string}
 */
export function describeWeatherCode(code) {
  const map = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    80: 'Slight showers',
    81: 'Moderate showers',
    82: 'Violent showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with hail',
    99: 'Thunderstorm with heavy hail',
  };
  return map[code] ?? 'Unknown';
}

/**
 * @typedef {{
 *   current: { temperature: number, humidity: number, windSpeed: number, weatherCode: number, description: string },
 *   forecast: Array<{ date: string, tempMax: number, tempMin: number, weatherCode: number, description: string }>,
 *   fetchedAt: string,
 *   fromCache?: boolean,
 *   stale?: boolean
 * }} WeatherData
 */
