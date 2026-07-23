import React from 'react';
import { Header } from './components/Header.jsx';
import { AddCityForm } from './components/AddCityForm.jsx';
import { Dashboard } from './components/Dashboard.jsx';
import { useWeather } from './hooks/useWeather.js';

export default function App() {
  const {
    cities,
    weatherMap,
    loadingMap,
    errorMap,
    lastUpdated,
    isRefreshing,
    refreshAll,
    addCityToState,
    removeCityFromState,
  } = useWeather();

  return (
    <div>
      <Header
        lastUpdated={lastUpdated}
        isRefreshing={isRefreshing}
        onRefresh={refreshAll}
      />
      <AddCityForm onCityAdded={addCityToState} />
      <Dashboard
        cities={cities}
        weatherMap={weatherMap}
        loadingMap={loadingMap}
        errorMap={errorMap}
        onCityRemoved={removeCityFromState}
      />
    </div>
  );
}
