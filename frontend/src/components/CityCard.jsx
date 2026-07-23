import React from 'react';
import { removeCity } from '../api/weatherApi.js';
import { CurrentWeather } from './CurrentWeather.jsx';
import { ForecastStrip } from './ForecastStrip.jsx';
import styles from './CityCard.module.css';

/**
 * Card displaying weather for a single city.
 *
 * @param {{
 *   city: import('../api/weatherApi.js').City,
 *   weather: import('../api/weatherApi.js').WeatherData | undefined,
 *   isLoading: boolean,
 *   error: string | null,
 *   onRemoved: (id: number) => void,
 * }} props
 */
export function CityCard({ city, weather, isLoading, error, onRemoved }) {
  const [removing, setRemoving] = React.useState(false);

  const handleRemove = async () => {
    setRemoving(true);
    try {
      await removeCity(city.id);
      onRemoved(city.id);
    } catch {
      setRemoving(false);
    }
  };

  return (
    <article
      className={styles.card}
      data-testid={`city-card-${city.id}`}
      aria-label={`Weather card for ${city.name}`}
    >
      {/* Card header */}
      <div className={styles.cardHeader}>
        <div className={styles.cityInfo}>
          <h2 className={styles.cityName} data-testid="city-name">
            {city.name}
          </h2>
          {city.country && (
            <span className={styles.country}>{city.country}</span>
          )}
        </div>
        <button
          className={styles.removeBtn}
          onClick={handleRemove}
          disabled={removing}
          aria-label={`Remove ${city.name}`}
          data-testid={`remove-city-${city.id}`}
        >
          ✕
        </button>
      </div>

      {/* Card body */}
      <div className={styles.body}>
        {isLoading && (
          <div className={styles.loading} data-testid="weather-loading">
            <div className={styles.spinner} aria-hidden="true" />
            <span>Loading weather…</span>
          </div>
        )}

        {!isLoading && error && (
          <p className={styles.error} role="alert" data-testid="weather-error">
            ⚠️ {error}
          </p>
        )}

        {!isLoading && !error && weather && (
          <>
            <CurrentWeather weather={weather.current} />
            {weather.stale && (
              <p className={styles.staleNote}>⚠️ Showing cached data</p>
            )}
            <ForecastStrip forecast={weather.forecast} />
          </>
        )}
      </div>
    </article>
  );
}
