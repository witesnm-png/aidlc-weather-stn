# User Stories — Weather Dashboard

## Epic 1: City Management

### US-01: Add a City
**As** Alex the Traveler,  
**I want** to type a city name and add it to my dashboard,  
**so that** I can see the weather for cities I care about.

**Acceptance Criteria**:
- [ ] An input field and "Add" button are visible on the dashboard
- [ ] Typing a city name and clicking Add fetches weather for that city
- [ ] The city card appears on the dashboard immediately after adding
- [ ] An error message is shown if the city name cannot be geocoded
- [ ] An error message is shown if the city already exists in the list
- [ ] The input clears after a successful add
- [ ] The city persists after a page refresh or backend restart

---

### US-02: Remove a City
**As** Alex the Traveler,  
**I want** to remove a city from my dashboard,  
**so that** I can keep only the cities I currently care about.

**Acceptance Criteria**:
- [ ] Each city card has a visible remove button (×)
- [ ] Clicking the remove button deletes the city from the dashboard immediately
- [ ] The city is also deleted from the backend database
- [ ] The removed city does not reappear after a page refresh

---

### US-03: Persistent City List
**As** Jordan the Remote Worker,  
**I want** my city list to be saved between sessions,  
**so that** I don't have to re-enter cities every time I visit the dashboard.

**Acceptance Criteria**:
- [ ] Cities added in a previous session are still present on reload
- [ ] Cities are stored in a database on the backend (SQLite)
- [ ] City list survives backend service restarts

---

## Epic 2: Weather Display

### US-04: View Current Weather
**As** Alex the Traveler,  
**I want** to see the current weather for each of my cities,  
**so that** I can quickly understand conditions without navigating away.

**Acceptance Criteria**:
- [ ] Each city card displays: city name, current temperature (°C), weather description, humidity (%), wind speed (km/h), and a weather condition icon
- [ ] Weather data is loaded from Open-Meteo
- [ ] A loading indicator is shown while data is being fetched
- [ ] An error state is shown if weather data cannot be retrieved

---

### US-05: View 5-Day Forecast
**As** Alex the Traveler,  
**I want** to see a 5-day forecast for each city,  
**so that** I can plan ahead for upcoming days.

**Acceptance Criteria**:
- [ ] Each city card includes a 5-day forecast strip
- [ ] Each day in the strip shows: date, high temperature (°C), low temperature (°C), and weather description/icon
- [ ] The forecast is displayed below the current conditions
- [ ] The forecast data comes from the same Open-Meteo API call as current weather

---

## Epic 3: Data Freshness

### US-06: Auto-Refresh Weather Data
**As** Jordan the Remote Worker,  
**I want** the weather data to refresh automatically,  
**so that** the information stays current without me having to do anything.

**Acceptance Criteria**:
- [ ] Weather data refreshes automatically every 5 minutes
- [ ] The refresh happens silently in the background without disrupting the UI
- [ ] A "last updated" timestamp is visible on each card or globally

---

### US-07: Manual Refresh
**As** Alex the Traveler,  
**I want** to manually trigger a weather refresh for all cities,  
**so that** I can get the latest data on demand.

**Acceptance Criteria**:
- [ ] A "Refresh All" button is present in the header or toolbar
- [ ] Clicking it fetches fresh weather for all cities simultaneously
- [ ] Loading indicators are shown on all cards during the refresh
- [ ] The "last updated" timestamp updates after the refresh completes

---

## Story-to-Unit Mapping

| Story | Unit |
|---|---|
| US-01 Add a City | backend-api + frontend-spa |
| US-02 Remove a City | backend-api + frontend-spa |
| US-03 Persistent City List | backend-api |
| US-04 View Current Weather | backend-api + frontend-spa |
| US-05 View 5-Day Forecast | backend-api + frontend-spa |
| US-06 Auto-Refresh Weather | frontend-spa |
| US-07 Manual Refresh | frontend-spa |
