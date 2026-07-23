# Requirements Document — Weather Dashboard

## Intent Analysis Summary

| Attribute | Value |
|---|---|
| **User Request** | Create a weather dashboard with a frontend showing cities the user added, and a backend to add new cities. Show the latest weather forecast for each city. |
| **Request Type** | New Project (Greenfield) |
| **Scope Estimate** | Multiple Components — frontend SPA + backend REST API |
| **Complexity Estimate** | Moderate |

---

## Technology Stack Decisions

| Concern | Decision | Rationale |
|---|---|---|
| **Weather Data** | Open-Meteo API | Fully free, no API key required, reliable REST API |
| **Frontend** | React + Vite | Fast dev experience, component model suits dashboard UI |
| **Backend** | Node.js + Express | Lightweight, same language across stack, fast to develop |
| **Database** | SQLite (via better-sqlite3) | File-based, zero infrastructure setup, persists across restarts |
| **Deployment** | Docker (docker-compose) | Portable, runs locally and can be pushed to any cloud |
| **Authentication** | None | Single-user app, no auth required |

---

## Functional Requirements

### FR-01: City Management
- **FR-01.1** The user can add a city by name via a form in the UI
- **FR-01.2** The system validates that the city name is non-empty before submission
- **FR-01.3** The user can remove any city from the dashboard
- **FR-01.4** The city list persists across backend restarts (stored in SQLite)
- **FR-01.5** Duplicate city names are rejected (case-insensitive check)

### FR-02: Weather Display
- **FR-02.1** Each city is displayed as a card in a responsive grid layout
- **FR-02.2** Each card shows: city name, current temperature (°C), weather description, humidity (%), wind speed (km/h), and weather icon
- **FR-02.3** Each card shows a 5-day daily forecast with high/low temperatures and weather description
- **FR-02.4** Weather data is fetched from Open-Meteo using city coordinates (resolved via geocoding)

### FR-03: Data Refresh
- **FR-03.1** Weather data auto-refreshes every 5 minutes while the page is open
- **FR-03.2** Weather is also fetched immediately when a new city is added
- **FR-03.3** A manual "Refresh All" button is available for on-demand updates

### FR-04: Backend REST API
- **FR-04.1** `GET /api/cities` — returns list of all saved cities with their coordinates
- **FR-04.2** `POST /api/cities` — adds a new city (geocodes name to lat/lon, stores in DB)
- **FR-04.3** `DELETE /api/cities/:id` — removes a city by ID
- **FR-04.4** `GET /api/weather/:cityId` — returns current + 5-day forecast for a city (proxied from Open-Meteo)

---

## Non-Functional Requirements

### NFR-01: Performance
- **NFR-01.1** Initial page load completes within 3 seconds on a local network
- **NFR-01.2** Weather data fetch per city completes within 2 seconds under normal conditions
- **NFR-01.3** Backend caches weather responses per city for 5 minutes to avoid redundant API calls

### NFR-02: Usability
- **NFR-02.1** The UI is responsive and usable on both desktop and mobile viewports
- **NFR-02.2** Loading states are shown while weather data is being fetched
- **NFR-02.3** Error messages are shown if geocoding fails (city not found) or weather fetch fails

### NFR-03: Reliability
- **NFR-03.1** If Open-Meteo is unavailable, the UI shows the last cached data with a stale-data indicator
- **NFR-03.2** Backend returns meaningful HTTP error codes (400 for bad input, 404 for not found, 502 for upstream failure)

### NFR-04: Maintainability
- **NFR-04.1** Frontend and backend are separate packages with their own package.json
- **NFR-04.2** Environment variables used for configurable values (port, cache TTL)
- **NFR-04.3** Code is organized in clearly named modules (routes, services, components)

### NFR-05: Portability
- **NFR-05.1** Application runs via `docker-compose up` with no manual setup beyond Docker being installed
- **NFR-05.2** A `docker-compose.yml` at the workspace root orchestrates frontend (Nginx) and backend (Node) containers

---

## User Scenarios

### Scenario 1: Add a new city
1. User types "Tokyo" in the Add City input and clicks Add
2. Backend geocodes "Tokyo" → lat/lon
3. City is saved to SQLite and returned to frontend
4. Frontend fetches weather for Tokyo and renders a new card

### Scenario 2: View forecast
1. User sees a city card with current temp, conditions, humidity, wind
2. User expands or scrolls the card to see the 5-day forecast strip

### Scenario 3: Remove a city
1. User clicks the remove (×) button on a city card
2. City is deleted from backend DB
3. Card is removed from the dashboard

### Scenario 4: City not found
1. User types "Xyzzyville" and clicks Add
2. Backend geocoding returns no results
3. UI shows an inline error: "City not found. Please check the name and try again."

### Scenario 5: Auto-refresh
1. User leaves the dashboard open
2. Every 5 minutes the frontend re-fetches weather for all cities
3. Cards update silently in the background

---

## System Boundaries

```
Browser (React SPA)
    |
    | HTTP REST (JSON)
    v
Express Backend (Node.js)
    |-- SQLite DB (city list + coordinates)
    |
    | HTTP (Open-Meteo REST API)
    v
Open-Meteo  (geocoding + weather forecast)
```

---

## Out of Scope
- User authentication and multi-user support
- Push notifications or weather alerts
- Historical weather data
- Map view
- Unit conversion toggle (always Celsius/metric for now)

---

## Extension Configuration
- **Security Baseline**: Disabled (prototype/development project)
- **Property-Based Testing**: Disabled (simple CRUD application)
