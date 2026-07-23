import { createDb } from './db.js';

/**
 * Seeds the database with a few default cities for demos/testing.
 * Safe to run multiple times — skips cities that already exist.
 */
const SEED_CITIES = [
  { name: 'London', latitude: 51.5085, longitude: -0.1257, country: 'United Kingdom' },
  { name: 'Tokyo', latitude: 35.6892, longitude: 139.6922, country: 'Japan' },
  { name: 'New York', latitude: 40.7143, longitude: -74.006, country: 'United States' },
];

export function seed(dbPath) {
  const db = createDb(dbPath);

  const findByName = db.prepare('SELECT id FROM cities WHERE LOWER(name) = LOWER(?)');
  const insert = db.prepare(
    'INSERT INTO cities (name, latitude, longitude, country) VALUES (?, ?, ?, ?)'
  );

  let inserted = 0;
  for (const city of SEED_CITIES) {
    const existing = findByName.get(city.name);
    if (!existing) {
      insert.run(city.name, city.latitude, city.longitude, city.country);
      inserted++;
    }
  }

  db.close();
  return { total: SEED_CITIES.length, inserted, skipped: SEED_CITIES.length - inserted };
}

// Run directly: node --experimental-sqlite src/seed.js
const result = seed();
console.log(`Seed complete: ${result.inserted} inserted, ${result.skipped} skipped (already existed).`);
