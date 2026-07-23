import { Router } from 'express';
import { ValidationError, DuplicateCityError } from '../services/cityService.js';
import { NotFoundError } from '../services/geocodingService.js';

/**
 * Registers city CRUD routes on the provided Express router.
 *
 * @param {import('../services/cityService.js').CityService} cityService
 * @returns {import('express').Router}
 */
export function createCityRouter(cityService) {
  const router = Router();

  // GET /api/cities
  router.get('/', (req, res) => {
    const cities = cityService.getAllCities();
    res.json(cities);
  });

  // POST /api/cities
  router.post('/', async (req, res) => {
    const { name } = req.body ?? {};

    try {
      const city = await cityService.addCity(name);
      res.status(201).json(city);
    } catch (err) {
      if (err instanceof ValidationError) {
        return res.status(400).json({ error: err.message });
      }
      if (err instanceof DuplicateCityError) {
        return res.status(409).json({ error: err.message });
      }
      if (err instanceof NotFoundError) {
        return res.status(404).json({ error: err.message });
      }
      console.error('POST /api/cities unexpected error:', err);
      res.status(502).json({ error: 'Failed to resolve city. Please try again.' });
    }
  });

  // DELETE /api/cities/:id
  router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid city id' });
    }

    try {
      cityService.deleteCity(id);
      res.status(204).send();
    } catch (err) {
      if (err instanceof NotFoundError) {
        return res.status(404).json({ error: err.message });
      }
      console.error('DELETE /api/cities unexpected error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  return router;
}
