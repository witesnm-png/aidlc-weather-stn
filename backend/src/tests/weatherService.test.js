import { jest } from '@jest/globals';
import { describeWeatherCode, clearCache } from '../services/weatherService.js';

describe('weatherService', () => {
  beforeEach(() => {
    clearCache();
  });

  describe('describeWeatherCode', () => {
    it('maps known codes to descriptions', () => {
      expect(describeWeatherCode(0)).toBe('Clear sky');
      expect(describeWeatherCode(3)).toBe('Overcast');
      expect(describeWeatherCode(63)).toBe('Moderate rain');
      expect(describeWeatherCode(95)).toBe('Thunderstorm');
    });

    it('returns Unknown for unrecognised codes', () => {
      expect(describeWeatherCode(999)).toBe('Unknown');
    });
  });
});
