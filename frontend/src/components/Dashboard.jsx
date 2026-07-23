import React from 'react';
import { CityCard } from './CityCard.jsx';
import styles from './Dashboard.module.css';

/**
 * Responsive grid of CityCard components.
 *
 * @param {{
 *   cities: import('../api/weatherApi.js').City[],
 *   weatherMap: Record<number, object>,
 *   loadingMap: Record<number, boolean>,
 *   errorMap: Record<number, string|null>,
 *   onCityRemoved: (id: number) => void,
 * }} props
 */
export function Dashboard({
  cities,
  weatherMap,
  loadingMap,
  errorMap,
  onCityRemoved,
}) {
  if (cities.length === 0) {
    return (
      <div className={styles.empty} data-testid="dashboard-empty">
        <span className={styles.emptyIcon}>🌍</span>
        <p className={styles.emptyText}>No cities yet.</p>
        <p className={styles.emptyHint}>
          Use the form above to add a city and see its forecast.
        </p>
      </div>
    );
  }

  return (
    <main className={styles.grid} data-testid="dashboard-grid">
      {cities.map((city) => (
        <CityCard
          key={city.id}
          city={city}
          weather={weatherMap[city.id]}
          isLoading={loadingMap[city.id] ?? false}
          error={errorMap[city.id] ?? null}
          onRemoved={onCityRemoved}
        />
      ))}
    </main>
  );
}
