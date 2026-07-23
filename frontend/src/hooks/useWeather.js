import { useState, useEffect, useCallback, useRef } from 'react';
import { getCities, getWeather } from '../api/weatherApi.js';

const REFRESH_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

/**
 * Manages the list of cities and their weather data.
 * Handles loading states, errors, and auto-refresh.
 *
 * @returns {{
 *   cities: import('../api/weatherApi.js').City[],
 *   weatherMap: Record<number, import('../api/weatherApi.js').WeatherData>,
 *   loadingMap: Record<number, boolean>,
 *   errorMap: Record<number, string|null>,
 *   lastUpdated: Date|null,
 *   isRefreshing: boolean,
 *   refreshAll: () => void,
 *   addCityToState: (city: import('../api/weatherApi.js').City) => void,
 *   removeCityFromState: (id: number) => void,
 * }}
 */
export function useWeather() {
  const [cities, setCities] = useState([]);
  const [weatherMap, setWeatherMap] = useState({});
  const [loadingMap, setLoadingMap] = useState({});
  const [errorMap, setErrorMap] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const citiesRef = useRef(cities);
  citiesRef.current = cities;

  const fetchWeatherForCity = useCallback(async (city) => {
    setLoadingMap((prev) => ({ ...prev, [city.id]: true }));
    setErrorMap((prev) => ({ ...prev, [city.id]: null }));

    try {
      const { weather } = await getWeather(city.id);
      setWeatherMap((prev) => ({ ...prev, [city.id]: weather }));
    } catch (err) {
      const msg =
        err.response?.data?.error ?? 'Failed to load weather data';
      setErrorMap((prev) => ({ ...prev, [city.id]: msg }));
    } finally {
      setLoadingMap((prev) => ({ ...prev, [city.id]: false }));
    }
  }, []);

  const refreshAll = useCallback(async () => {
    const current = citiesRef.current;
    if (current.length === 0) return;

    setIsRefreshing(true);
    await Promise.allSettled(current.map(fetchWeatherForCity));
    setLastUpdated(new Date());
    setIsRefreshing(false);
  }, [fetchWeatherForCity]);

  // Load cities + initial weather on mount
  useEffect(() => {
    (async () => {
      try {
        const saved = await getCities();
        setCities(saved);
        if (saved.length > 0) {
          await Promise.allSettled(saved.map(fetchWeatherForCity));
          setLastUpdated(new Date());
        }
      } catch (err) {
        console.error('Failed to load cities:', err);
      }
    })();
  }, [fetchWeatherForCity]);

  // Auto-refresh interval
  useEffect(() => {
    const timer = setInterval(refreshAll, REFRESH_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [refreshAll]);

  const addCityToState = useCallback(
    (city) => {
      setCities((prev) => [...prev, city]);
      fetchWeatherForCity(city);
    },
    [fetchWeatherForCity]
  );

  const removeCityFromState = useCallback((id) => {
    setCities((prev) => prev.filter((c) => c.id !== id));
    setWeatherMap((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setLoadingMap((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setErrorMap((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  return {
    cities,
    weatherMap,
    loadingMap,
    errorMap,
    lastUpdated,
    isRefreshing,
    refreshAll,
    addCityToState,
    removeCityFromState,
  };
}
