import React from 'react';
import { getWeatherEmoji } from '../utils/weatherIcons.js';
import styles from './ForecastStrip.module.css';

/**
 * Renders a horizontal 5-day forecast strip.
 *
 * @param {{ forecast: Array<{ date: string, tempMax: number, tempMin: number, weatherCode: number, description: string }> }} props
 */
export function ForecastStrip({ forecast }) {
  if (!forecast || forecast.length === 0) return null;

  return (
    <div className={styles.strip} data-testid="forecast-strip">
      {forecast.map((day) => {
        const label = formatDate(day.date);
        return (
          <div key={day.date} className={styles.day} data-testid="forecast-day">
            <span className={styles.label}>{label}</span>
            <span className={styles.icon} aria-label={day.description}>
              {getWeatherEmoji(day.weatherCode)}
            </span>
            <span className={styles.high}>{Math.round(day.tempMax)}°</span>
            <span className={styles.low}>{Math.round(day.tempMin)}°</span>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Formats an ISO date string to a short weekday label.
 * Today → "Today", otherwise → "Mon", "Tue", etc.
 *
 * @param {string} dateStr  ISO date string e.g. "2026-07-23"
 * @returns {string}
 */
function formatDate(dateStr) {
  const today = new Date().toISOString().slice(0, 10);
  if (dateStr === today) return 'Today';
  const date = new Date(dateStr + 'T12:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}
