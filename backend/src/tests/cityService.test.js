import { CityService, ValidationError, DuplicateCityError } from '../services/cityService.js';
import { NotFoundError } from '../services/geocodingService.js';

function makeMockRepo(cities = []) {
  const store = [...cities];
  let nextId = store.length + 1;
  return {
    findAll: () => store,
    findById: (id) => store.find((c) => c.id === id),
    findByName: (name) =>
      store.find((c) => c.name.toLowerCase() === name.toLowerCase()),
    insert: (city) => {
      const saved = { ...city, id: nextId++, created_at: new Date().toISOString() };
      store.push(saved);
      return saved;
    },
    deleteById: (id) => {
      const idx = store.findIndex((c) => c.id === id);
      if (idx === -1) return false;
      store.splice(idx, 1);
      return true;
    },
  };
}

describe('CityService', () => {
  describe('getAllCities', () => {
    it('returns all cities from repository', () => {
      const repo = makeMockRepo([
        { id: 1, name: 'Paris', latitude: 48.8, longitude: 2.3, country: 'France' },
      ]);
      const service = new CityService(repo);
      const result = service.getAllCities();
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Paris');
    });
  });

  describe('addCity', () => {
    it('geocodes, checks for duplicates, and inserts successfully', async () => {
      const fakeGeocode = async () => ({
        name: 'London', latitude: 51.5, longitude: -0.1, country: 'UK',
      });
      const repo = makeMockRepo();
      const service = new CityService(repo, fakeGeocode);

      const city = await service.addCity('London');
      expect(city.name).toBe('London');
      expect(city.id).toBeDefined();
    });

    it('throws ValidationError for empty name', async () => {
      const repo = makeMockRepo();
      const service = new CityService(repo);
      await expect(service.addCity('')).rejects.toThrow(ValidationError);
      await expect(service.addCity('  ')).rejects.toThrow(ValidationError);
    });

    it('throws DuplicateCityError when city already exists', async () => {
      const repo = makeMockRepo([
        { id: 1, name: 'Tokyo', latitude: 35.6, longitude: 139.6, country: 'Japan' },
      ]);
      const service = new CityService(repo);
      await expect(service.addCity('Tokyo')).rejects.toThrow(DuplicateCityError);
    });

    it('throws NotFoundError when geocoding fails', async () => {
      const fakeGeocode = async () => {
        throw new NotFoundError('City "Nowhere" not found');
      };
      const repo = makeMockRepo();
      const service = new CityService(repo, fakeGeocode);
      await expect(service.addCity('Nowhere')).rejects.toThrow(NotFoundError);
    });

    it('normalises whitespace in city name before duplicate check', async () => {
      const repo = makeMockRepo([
        { id: 1, name: 'Berlin', latitude: 52.5, longitude: 13.4, country: 'Germany' },
      ]);
      const service = new CityService(repo);
      await expect(service.addCity('  Berlin  ')).rejects.toThrow(DuplicateCityError);
    });
  });

  describe('deleteCity', () => {
    it('deletes an existing city and returns true', () => {
      const repo = makeMockRepo([
        { id: 1, name: 'Berlin', latitude: 52.5, longitude: 13.4, country: 'Germany' },
      ]);
      const service = new CityService(repo);
      expect(service.deleteCity(1)).toBe(true);
    });

    it('throws NotFoundError for unknown id', () => {
      const repo = makeMockRepo();
      const service = new CityService(repo);
      expect(() => service.deleteCity(999)).toThrow(NotFoundError);
    });
  });
});
