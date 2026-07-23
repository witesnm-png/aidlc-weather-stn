import express from 'express';
import cors from 'cors';
import { createCityRouter } from './controllers/cityController.js';
import { createWeatherRouter } from './controllers/weatherController.js';
import { CityService } from './services/cityService.js';
import { CityRepository } from './repositories/cityRepository.js';

/**
 * Creates and configures the Express application.
 *
 * @param {import('node:sqlite').DatabaseSync} db
 * @param {{ geocodeCity?: Function }} [overrides] - Injectable overrides for testing
 * @returns {import('express').Application}
 */
export function createApp(db, overrides = {}) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  const cityRepository = new CityRepository(db);
  const cityService = new CityService(cityRepository, overrides.geocodeCity);

  app.use('/api/cities', createCityRouter(cityService));
  app.use('/api/weather', createWeatherRouter(cityRepository));

  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  // Global error handler
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, _next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}
