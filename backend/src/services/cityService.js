import { geocodeCity as defaultGeocodeCity, NotFoundError } from './geocodingService.js';

export class CityService {
  /**
   * @param {import('../repositories/cityRepository.js').CityRepository} cityRepository
   * @param {Function} [geocodeFn] - Injectable geocoder (for testing)
   */
  constructor(cityRepository, geocodeFn) {
    this._repo = cityRepository;
    this._geocode = geocodeFn ?? defaultGeocodeCity;
  }

  /** @returns {import('../repositories/cityRepository.js').City[]} */
  getAllCities() {
    return this._repo.findAll();
  }

  /**
   * Geocodes the city name, checks for duplicates, then persists.
   *
   * @param {string} cityName
   * @returns {Promise<import('../repositories/cityRepository.js').City>}
   * @throws {NotFoundError} if geocoding fails
   * @throws {DuplicateCityError} if city already exists
   * @throws {ValidationError} if cityName is invalid
   */
  async addCity(cityName) {
    const trimmed = (cityName ?? '').trim();
    if (!trimmed) {
      throw new ValidationError('City name must not be empty');
    }

    // Check for duplicate (case-insensitive)
    const existing = this._repo.findByName(trimmed);
    if (existing) {
      throw new DuplicateCityError(`"${trimmed}" is already on your dashboard`);
    }

    const geo = await this._geocode(trimmed);

    return this._repo.insert({
      name: geo.name,
      latitude: geo.latitude,
      longitude: geo.longitude,
      country: geo.country,
    });
  }

  /**
   * @param {number} id
   * @returns {boolean}
   * @throws {NotFoundError} if city does not exist
   */
  deleteCity(id) {
    const deleted = this._repo.deleteById(id);
    if (!deleted) {
      throw new NotFoundError(`City with id ${id} not found`);
    }
    return true;
  }
}

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class DuplicateCityError extends Error {
  constructor(message) {
    super(message);
    this.name = 'DuplicateCityError';
  }
}
