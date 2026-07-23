import { Router } from 'express';
import { getWeather } from '../services/weatherService.js';

/**
 * Registers weather routes on the provided Express router.
 *
 * @param {import('../repositories/cityRepository.js').CityRepository} cityRepository
 * @returns {import('express').Router}
 */
export function createWeatherRouter(cityRepository) {
  const router = Router();

  // GET /api/weather/:cityId
  router.get('/:cityId', async (req, res) => {
    const cityId = parseInt(req.params.cityId, 10);
    if (isNaN(cityId)) {
      return res.status(400).json({ error: 'Invalid city id' });
    }

    const city = cityRepository.findById(cityId);
    if (!city) {
      return res.status(404).json({ error: `City with id ${cityId} not found` });
    }

    try {
      const weather = await getWeather(city.latitude, city.longitude);
      res.json({ city, weather });
    } catch (err) {
      console.error(`GET /api/weather/${cityId} error:`, err);
      res.status(502).json({ error: 'Unable to fetch weather data. Please try again.' });
    }
  });

  return router;
}
