# Component Definitions — Weather Dashboard

## Backend Components

### CityController
**Responsibility**: HTTP request handling for city CRUD operations. Validates input, delegates to CityService, formats HTTP responses.

### CityService
**Responsibility**: Business logic for city management. Coordinates geocoding, duplicate checking, and database persistence.

### WeatherController
**Responsibility**: HTTP request handling for weather data. Delegates to WeatherService, returns cached or fresh weather data.

### WeatherService
**Responsibility**: Fetches weather forecasts from Open-Meteo. Implements in-memory caching with a 5-minute TTL to avoid redundant external calls.

### GeocodingService
**Responsibility**: Resolves city names to latitude/longitude coordinates using Open-Meteo's geocoding API.

### CityRepository
**Responsibility**: SQLite data access for city records. Abstracts all SQL operations (create, read, delete).

### Database
**Responsibility**: SQLite database initialisation, schema creation (cities table), and connection management.

---

## Frontend Components

### App
**Responsibility**: Root component. Holds global state (city list). Orchestrates layout of Header, AddCityForm, and Dashboard.

### Header
**Responsibility**: App title, "Refresh All" button, and last-updated timestamp.

### AddCityForm
**Responsibility**: Controlled input for city name entry. Handles submit, loading state, and inline error display.

### Dashboard
**Responsibility**: Responsive grid container that renders a CityCard for each saved city.

### CityCard
**Responsibility**: Displays a single city's current weather and 5-day forecast. Contains CurrentWeather and ForecastStrip sub-components. Has remove button.

### CurrentWeather
**Responsibility**: Renders current temperature, description, icon, humidity, and wind speed for a city.

### ForecastStrip
**Responsibility**: Renders 5-day daily forecast — date, high/low temps, icon per day.

### weatherService (frontend)
**Responsibility**: Axios-based API client. Calls backend endpoints for city CRUD and weather data.

### useWeather (custom hook)
**Responsibility**: Manages weather data state, loading flags, error state, and the 5-minute auto-refresh interval.
