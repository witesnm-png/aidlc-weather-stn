import React from 'react';
import styles from './Header.module.css';

/**
 * App header with title, last-updated timestamp, and refresh button.
 */
export function Header({ lastUpdated, isRefreshing, onRefresh }) {
  const formattedTime = lastUpdated
    ? lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <header className={styles.header}>
      <div className={styles.titleGroup}>
        <span className={styles.logo}>⛅</span>
        <h1 className={styles.title}>Weather Dashboard</h1>
      </div>
      <div className={styles.controls}>
        {formattedTime && (
          <span className={styles.lastUpdated}>
            Updated {formattedTime}
          </span>
        )}
        <button
          className={styles.refreshBtn}
          onClick={onRefresh}
          disabled={isRefreshing}
          data-testid="header-refresh-button"
          aria-label="Refresh all city weather"
        >
          {isRefreshing ? '↻ Refreshing…' : '↻ Refresh All'}
        </button>
      </div>
    </header>
  );
}
