import React from 'react';
import { getWeatherEmoji } from '../utils/weatherIcons.js';
import styles from './CurrentWeather.module.css';

/**
 * Displays current weather conditions for a city.
 *
 * @param {{ weather: import('../api/weatherApi.js').WeatherData['current'] }} props
 */
export function CurrentWeather({ weather }) {
  return (
    <div className={styles.current} data-testid="current-weather">
      <div className={styles.main}>
        <span
          className={styles.icon}
          aria-label={weather.description}
          data-testid="weather-icon"
        >
          {getWeatherEmoji(weather.weatherCode)}
        </span>
        <span className={styles.temp} data-testid="current-temperature">
          {Math.round(weather.temperature)}°C
        </span>
      </div>
      <p className={styles.description} data-testid="weather-description">
        {weather.description}
      </p>
      <div className={styles.details}>
        <span
          className={styles.detail}
          title="Humidity"
          data-testid="weather-humidity"
        >
          💧 {weather.humidity}%
        </span>
        <span
          className={styles.detail}
          title="Wind speed"
          data-testid="weather-wind"
        >
          🌬️ {Math.round(weather.windSpeed)} km/h
        </span>
      </div>
    </div>
  );
}
