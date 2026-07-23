import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { CityCard } from '../components/CityCard.jsx';

vi.mock('../api/weatherApi.js', () => ({
  removeCity: vi.fn(),
}));

import { removeCity } from '../api/weatherApi.js';

const mockCity = { id: 1, name: 'Tokyo', country: 'Japan', latitude: 35.68, longitude: 139.69 };

const mockWeather = {
  current: {
    temperature: 28,
    humidity: 65,
    windSpeed: 12,
    weatherCode: 2,
    description: 'Partly cloudy',
  },
  forecast: [
    { date: '2026-07-23', tempMax: 30, tempMin: 22, weatherCode: 2, description: 'Partly cloudy' },
    { date: '2026-07-24', tempMax: 27, tempMin: 21, weatherCode: 63, description: 'Moderate rain' },
    { date: '2026-07-25', tempMax: 25, tempMin: 20, weatherCode: 80, description: 'Slight showers' },
    { date: '2026-07-26', tempMax: 29, tempMin: 22, weatherCode: 1, description: 'Mainly clear' },
    { date: '2026-07-27', tempMax: 31, tempMin: 23, weatherCode: 0, description: 'Clear sky' },
  ],
  fetchedAt: '2026-07-23T10:00:00.000Z',
};

describe('CityCard', () => {
  beforeEach(() => vi.clearAllMocks());

  it('renders city name and country', () => {
    render(
      <CityCard city={mockCity} weather={mockWeather} isLoading={false} error={null} onRemoved={() => {}} />
    );
    expect(screen.getByTestId('city-name')).toHaveTextContent('Tokyo');
    expect(screen.getByText('Japan')).toBeInTheDocument();
  });

  it('shows loading state when isLoading is true', () => {
    render(
      <CityCard city={mockCity} weather={undefined} isLoading={true} error={null} onRemoved={() => {}} />
    );
    expect(screen.getByTestId('weather-loading')).toBeInTheDocument();
  });

  it('shows error message when error is provided', () => {
    render(
      <CityCard city={mockCity} weather={undefined} isLoading={false} error="API unavailable" onRemoved={() => {}} />
    );
    expect(screen.getByTestId('weather-error')).toHaveTextContent('API unavailable');
  });

  it('renders current weather and forecast when data is available', () => {
    render(
      <CityCard city={mockCity} weather={mockWeather} isLoading={false} error={null} onRemoved={() => {}} />
    );
    expect(screen.getByTestId('current-weather')).toBeInTheDocument();
    expect(screen.getByTestId('forecast-strip')).toBeInTheDocument();
    expect(screen.getByTestId('current-temperature')).toHaveTextContent('28°C');
  });

  it('calls onRemoved with city id after successful delete', async () => {
    removeCity.mockResolvedValue();
    const onRemoved = vi.fn();

    render(
      <CityCard city={mockCity} weather={mockWeather} isLoading={false} error={null} onRemoved={onRemoved} />
    );
    fireEvent.click(screen.getByTestId(`remove-city-${mockCity.id}`));

    await waitFor(() => expect(onRemoved).toHaveBeenCalledWith(mockCity.id));
  });

  it('renders 5 forecast days', () => {
    render(
      <CityCard city={mockCity} weather={mockWeather} isLoading={false} error={null} onRemoved={() => {}} />
    );
    expect(screen.getAllByTestId('forecast-day')).toHaveLength(5);
  });
});
