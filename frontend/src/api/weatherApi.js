import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

/**
 * Fetch all saved cities.
 * @returns {Promise<City[]>}
 */
export async function getCities() {
  const { data } = await api.get('/cities');
  return data;
}

/**
 * Add a new city by name.
 * @param {string} name
 * @returns {Promise<City>}
 */
export async function addCity(name) {
  const { data } = await api.post('/cities', { name });
  return data;
}

/**
 * Remove a city by id.
 * @param {number} id
 * @returns {Promise<void>}
 */
export async function removeCity(id) {
  await api.delete(`/cities/${id}`);
}

/**
 * Fetch weather data for a city.
 * @param {number} cityId
 * @returns {Promise<WeatherResponse>}
 */
export async function getWeather(cityId) {
  const { data } = await api.get(`/weather/${cityId}`);
  return data;
}

/**
 * @typedef {{ id: number, name: string, latitude: number, longitude: number, country: string }} City
 * @typedef {{ city: City, weather: WeatherData }} WeatherResponse
 * @typedef {{
 *   current: { temperature: number, humidity: number, windSpeed: number, weatherCode: number, description: string },
 *   forecast: Array<{ date: string, tempMax: number, tempMin: number, weatherCode: number, description: string }>,
 *   fetchedAt: string
 * }} WeatherData
 */
