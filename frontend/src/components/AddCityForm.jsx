import React, { useState } from 'react';
import { addCity } from '../api/weatherApi.js';
import styles from './AddCityForm.module.css';

/**
 * Form for adding a new city to the dashboard.
 *
 * @param {{ onCityAdded: (city: object) => void }} props
 */
export function AddCityForm({ onCityAdded }) {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);

    try {
      const city = await addCity(trimmed);
      setValue('');
      onCityAdded(city);
    } catch (err) {
      const msg =
        err.response?.data?.error ?? 'Something went wrong. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <form
        className={styles.form}
        onSubmit={handleSubmit}
        data-testid="add-city-form"
      >
        <input
          className={styles.input}
          type="text"
          placeholder="Enter city name…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={loading}
          aria-label="City name"
          data-testid="add-city-input"
        />
        <button
          className={styles.button}
          type="submit"
          disabled={loading || !value.trim()}
          data-testid="add-city-submit"
        >
          {loading ? 'Adding…' : '+ Add City'}
        </button>
      </form>
      {error && (
        <p className={styles.error} role="alert" data-testid="add-city-error">
          {error}
        </p>
      )}
    </div>
  );
}
