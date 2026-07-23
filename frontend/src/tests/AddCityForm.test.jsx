import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { AddCityForm } from '../components/AddCityForm.jsx';

// Mock the API module
vi.mock('../api/weatherApi.js', () => ({
  addCity: vi.fn(),
}));

import { addCity } from '../api/weatherApi.js';

describe('AddCityForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders input and submit button', () => {
    render(<AddCityForm onCityAdded={() => {}} />);
    expect(screen.getByTestId('add-city-input')).toBeInTheDocument();
    expect(screen.getByTestId('add-city-submit')).toBeInTheDocument();
  });

  it('submit button is disabled when input is empty', () => {
    render(<AddCityForm onCityAdded={() => {}} />);
    expect(screen.getByTestId('add-city-submit')).toBeDisabled();
  });

  it('calls onCityAdded with the returned city on success', async () => {
    const mockCity = { id: 1, name: 'Paris', latitude: 48.85, longitude: 2.35, country: 'France' };
    addCity.mockResolvedValue(mockCity);
    const onCityAdded = vi.fn();

    render(<AddCityForm onCityAdded={onCityAdded} />);
    fireEvent.change(screen.getByTestId('add-city-input'), { target: { value: 'Paris' } });
    fireEvent.click(screen.getByTestId('add-city-submit'));

    await waitFor(() => expect(onCityAdded).toHaveBeenCalledWith(mockCity));
    // Input should be cleared
    expect(screen.getByTestId('add-city-input')).toHaveValue('');
  });

  it('displays error message when API returns 404', async () => {
    const err = { response: { data: { error: 'City "Nowhere" not found' } } };
    addCity.mockRejectedValue(err);

    render(<AddCityForm onCityAdded={() => {}} />);
    fireEvent.change(screen.getByTestId('add-city-input'), { target: { value: 'Nowhere' } });
    fireEvent.click(screen.getByTestId('add-city-submit'));

    await waitFor(() =>
      expect(screen.getByTestId('add-city-error')).toHaveTextContent('City "Nowhere" not found')
    );
  });

  it('displays generic error when API response has no message', async () => {
    addCity.mockRejectedValue(new Error('Network error'));

    render(<AddCityForm onCityAdded={() => {}} />);
    fireEvent.change(screen.getByTestId('add-city-input'), { target: { value: 'X' } });
    fireEvent.click(screen.getByTestId('add-city-submit'));

    await waitFor(() =>
      expect(screen.getByTestId('add-city-error')).toBeInTheDocument()
    );
  });
});
