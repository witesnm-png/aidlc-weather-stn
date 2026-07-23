/**
 * City repository — all SQL operations for the cities table.
 * Uses the built-in node:sqlite DatabaseSync API.
 */
export class CityRepository {
  /** @param {import('node:sqlite').DatabaseSync} db */
  constructor(db) {
    this._db = db;
  }

  /** @returns {City[]} */
  findAll() {
    const stmt = this._db.prepare('SELECT * FROM cities ORDER BY created_at ASC');
    return stmt.all();
  }

  /**
   * @param {number} id
   * @returns {City|undefined}
   */
  findById(id) {
    const stmt = this._db.prepare('SELECT * FROM cities WHERE id = ?');
    return stmt.get(id) ?? undefined;
  }

  /**
   * @param {string} name
   * @returns {City|undefined}
   */
  findByName(name) {
    const stmt = this._db.prepare(
      'SELECT * FROM cities WHERE LOWER(name) = LOWER(?)'
    );
    return stmt.get(name) ?? undefined;
  }

  /**
   * @param {{ name: string, latitude: number, longitude: number, country: string }} city
   * @returns {City}
   */
  insert(city) {
    const stmt = this._db.prepare(
      'INSERT INTO cities (name, latitude, longitude, country) VALUES (?, ?, ?, ?)'
    );
    const result = stmt.run(city.name, city.latitude, city.longitude, city.country);
    return this.findById(result.lastInsertRowid);
  }

  /**
   * @param {number} id
   * @returns {boolean} true if a row was deleted
   */
  deleteById(id) {
    const stmt = this._db.prepare('DELETE FROM cities WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
}

/**
 * @typedef {{ id: number, name: string, latitude: number, longitude: number, country: string, created_at: string }} City
 */
