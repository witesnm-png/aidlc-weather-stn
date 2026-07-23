import React from 'react';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { Dashboard } from '../components/Dashboard.jsx';

// CityCard makes real API calls — mock it
vi.mock('../api/weatherApi.js', () => ({ removeCity: vi.fn() }));

const cities = [
  { id: 1, name: 'London', country: 'UK', latitude: 51.5, longitude: -0.1 },
  { id: 2, name: 'Sydney', country: 'Australia', latitude: -33.8, longitude: 151.2 },
];

describe('Dashboard', () => {
  it('shows empty state when cities list is empty', () => {
    render(
      <Dashboard cities={[]} weatherMap={{}} loadingMap={{}} errorMap={{}} onCityRemoved={() => {}} />
    );
    expect(screen.getByTestId('dashboard-empty')).toBeInTheDocument();
  });

  it('renders a card for each city', () => {
    render(
      <Dashboard
        cities={cities}
        weatherMap={{}}
        loadingMap={{ 1: true, 2: true }}
        errorMap={{}}
        onCityRemoved={() => {}}
      />
    );
    expect(screen.getByTestId('dashboard-grid')).toBeInTheDocument();
    expect(screen.getByTestId('city-card-1')).toBeInTheDocument();
    expect(screen.getByTestId('city-card-2')).toBeInTheDocument();
  });
});
