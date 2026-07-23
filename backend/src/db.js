import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import fs from 'fs';

/**
 * Initialise and return a SQLite database connection using the built-in
 * node:sqlite module (Node.js >= 22.5).
 *
 * The DB path is determined by:
 * 1. An explicit `dbPath` argument (for tests)
 * 2. The DB_PATH environment variable (for Docker)
 * 3. Fallback to `./data/weather.db` relative to CWD
 *
 * @param {string} [dbPath] - Optional path override (used in tests).
 * @returns {import('node:sqlite').DatabaseSync}
 */
export function createDb(dbPath) {
  const resolvedPath =
    dbPath ?? process.env.DB_PATH ?? path.resolve(process.cwd(), 'data', 'weather.db');

  // Ensure the parent directory exists
  const dir = path.dirname(resolvedPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const db = new DatabaseSync(resolvedPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS cities (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT    NOT NULL,
      latitude   REAL    NOT NULL,
      longitude  REAL    NOT NULL,
      country    TEXT    NOT NULL DEFAULT '',
      created_at TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  return db;
}
