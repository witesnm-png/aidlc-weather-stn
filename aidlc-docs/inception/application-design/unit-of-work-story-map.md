# Unit of Work — Story Map

| Story ID | Story Title | backend-api | frontend-spa |
|---|---|---|---|
| US-01 | Add a City | POST /api/cities, geocoding, DB insert | AddCityForm, CityCard creation |
| US-02 | Remove a City | DELETE /api/cities/:id | CityCard remove button |
| US-03 | Persistent City List | SQLite persistence, GET /api/cities | App load, restore city list |
| US-04 | View Current Weather | GET /api/weather/:cityId, Open-Meteo | CityCard, CurrentWeather |
| US-05 | View 5-Day Forecast | 5-day data from Open-Meteo response | ForecastStrip |
| US-06 | Auto-Refresh Weather | Cache TTL support | useWeather hook, 5-min interval |
| US-07 | Manual Refresh | N/A (stateless backend) | Header Refresh button, useWeather |

## Build Order

1. **backend-api** — standalone, no frontend dependency
2. **frontend-spa** — depends on backend API contract being defined
