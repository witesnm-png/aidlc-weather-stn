# Weather Dashboard

A full-stack weather dashboard. Add cities to your list and see the current conditions plus a 5-day forecast for each one — powered by [Open-Meteo](https://open-meteo.com/) (no API key required).

## Features

- Add cities by name — auto-geocoded to coordinates
- 5-day daily forecast per city
- Auto-refresh every 5 minutes
- Manual "Refresh All" button
- Persistent city list (SQLite)
- Remove cities with one click
- Runs via Docker Compose

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite, CSS Modules |
| Backend | Node.js 22 + Express 4 |
| Database | SQLite (built-in `node:sqlite`) |
| Weather API | Open-Meteo (free, no key needed) |
| Deployment | Docker + Nginx |

## Quick Start (Docker)

```bash
docker-compose up --build
```

Open http://localhost in your browser.

The SQLite database is persisted in `./data/weather.db` on your machine.

## Local Development

**Backend** (requires Node.js >= 22.5):
```bash
cd backend
npm install
npm run dev
# API available at http://localhost:3001
```

**Frontend** (in a separate terminal):
```bash
cd frontend
npm install
npm run dev
# UI available at http://localhost:5173
```

The Vite dev server proxies `/api` requests to `localhost:3001`.

## Running Tests

```bash
# Backend (19 tests)
cd backend
npm run test:run

# Frontend (13 tests)
cd frontend
npm test
```

## API Reference

| Method | Path | Description |
|---|---|---|
| GET | `/api/cities` | List all saved cities |
| POST | `/api/cities` | Add a city `{ "name": "Tokyo" }` |
| DELETE | `/api/cities/:id` | Remove a city |
| GET | `/api/weather/:cityId` | Get current weather + 5-day forecast |
| GET | `/health` | Health check |

## Project Structure

```
aidlc-weather-stn/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Express route handlers
│   │   ├── repositories/    # SQLite data access
│   │   ├── services/        # Business logic
│   │   ├── tests/           # Jest test suites
│   │   ├── app.js           # Express app factory
│   │   ├── db.js            # SQLite initialisation
│   │   └── index.js         # Entry point
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios API client
│   │   ├── components/      # React components + CSS Modules
│   │   ├── hooks/           # useWeather custom hook
│   │   ├── tests/           # Vitest test suites
│   │   └── utils/           # Weather code → emoji
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
└── data/                    # SQLite DB (created at runtime)
```
