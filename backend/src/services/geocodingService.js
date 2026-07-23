import fetch from 'node-fetch';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

/**
 * Resolves a city name to its first matching geocoding result.
 *
 * @param {string} cityName
 * @returns {Promise<GeoResult>}
 * @throws {Error} if city is not found or the API is unreachable
 */
export async function geocodeCity(cityName) {
  const url = new URL(GEOCODING_URL);
  url.searchParams.set('name', cityName);
  url.searchParams.set('count', '1');
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  let response;
  try {
    response = await fetch(url.toString());
  } catch (err) {
    throw new Error(`Geocoding service unreachable: ${err.message}`);
  }

  if (!response.ok) {
    throw new Error(`Geocoding API error: HTTP ${response.status}`);
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new NotFoundError(`City "${cityName}" not found`);
  }

  const result = data.results[0];
  return {
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    country: result.country ?? '',
  };
}

export class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
  }
}

/**
 * @typedef {{ name: string, latitude: number, longitude: number, country: string }} GeoResult
 */
