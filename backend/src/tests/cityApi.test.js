import request from 'supertest';
import { createApp } from '../app.js';
import { createDb } from '../db.js';
import { NotFoundError } from '../services/geocodingService.js';
import path from 'path';
import os from 'os';
import fs from 'fs';

// Fake geocoder — controlled per test via module-level ref
let fakeGeocodeImpl = null;
const fakeGeocode = async (name) => {
  if (fakeGeocodeImpl) return fakeGeocodeImpl(name);
  throw new Error('fakeGeocodeImpl not set');
};

let app;
let db;
let tmpDb;

beforeAll(() => {
  tmpDb = path.join(os.tmpdir(), `test-weather-${Date.now()}.db`);
  db = createDb(tmpDb);
  // Inject fake geocoder so tests never hit the real network
  app = createApp(db, { geocodeCity: fakeGeocode });
});

afterAll(() => {
  db.close();
  if (fs.existsSync(tmpDb)) fs.unlinkSync(tmpDb);
});

beforeEach(() => {
  db.exec('DELETE FROM cities');
  fakeGeocodeImpl = null;
});

describe('GET /health', () => {
  it('returns 200 with status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('GET /api/cities', () => {
  it('returns empty array when no cities saved', async () => {
    const res = await request(app).get('/api/cities');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe('POST /api/cities', () => {
  it('creates a city when geocoding succeeds', async () => {
    fakeGeocodeImpl = async () => ({
      name: 'Paris', latitude: 48.85, longitude: 2.35, country: 'France',
    });

    const res = await request(app).post('/api/cities').send({ name: 'Paris' });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('Paris');
    expect(res.body.id).toBeDefined();
  });

  it('returns 400 for empty city name', async () => {
    const res = await request(app).post('/api/cities').send({ name: '' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('returns 409 for duplicate city', async () => {
    fakeGeocodeImpl = async () => ({
      name: 'Tokyo', latitude: 35.68, longitude: 139.69, country: 'Japan',
    });
    await request(app).post('/api/cities').send({ name: 'Tokyo' });

    const res = await request(app).post('/api/cities').send({ name: 'Tokyo' });
    expect(res.status).toBe(409);
  });

  it('returns 404 when city not found by geocoding', async () => {
    fakeGeocodeImpl = async () => {
      throw new NotFoundError('City "Xyzzy" not found');
    };

    const res = await request(app).post('/api/cities').send({ name: 'Xyzzy' });
    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/cities/:id', () => {
  it('deletes an existing city and returns 204', async () => {
    fakeGeocodeImpl = async () => ({
      name: 'Berlin', latitude: 52.52, longitude: 13.40, country: 'Germany',
    });
    const createRes = await request(app).post('/api/cities').send({ name: 'Berlin' });
    const cityId = createRes.body.id;

    const delRes = await request(app).delete(`/api/cities/${cityId}`);
    expect(delRes.status).toBe(204);

    const listRes = await request(app).get('/api/cities');
    expect(listRes.body).toHaveLength(0);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).delete('/api/cities/9999');
    expect(res.status).toBe(404);
  });

  it('returns 400 for non-numeric id', async () => {
    const res = await request(app).delete('/api/cities/abc');
    expect(res.status).toBe(400);
  });
});
