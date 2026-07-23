# Units of Work — Weather Dashboard

## Unit 1: backend-api

**Type**: Node.js / Express service  
**Directory**: `backend/`  
**Description**: REST API that manages the city list (SQLite) and proxies weather requests to Open-Meteo.

**Responsibilities**:
- City CRUD endpoints (`GET /api/cities`, `POST /api/cities`, `DELETE /api/cities/:id`)
- Weather proxy endpoint (`GET /api/weather/:cityId`)
- Geocoding integration (Open-Meteo geocoding API)
- In-memory weather cache (5-minute TTL)
- SQLite database schema and migrations

**Tech Stack**:
- Runtime: Node.js 20
- Framework: Express 4
- Database: SQLite via better-sqlite3
- HTTP client: node-fetch (for Open-Meteo)
- Testing: Jest + supertest
- Container: Dockerfile (node:20-alpine)

---

## Unit 2: frontend-spa

**Type**: React SPA served by Nginx  
**Directory**: `frontend/`  
**Description**: Single-page application that displays city weather cards and lets the user manage their city list.

**Responsibilities**:
- City card grid dashboard
- Add/remove city UI
- Current weather + 5-day forecast display
- Auto-refresh every 5 minutes
- Manual "Refresh All" button
- Loading states and error display

**Tech Stack**:
- Framework: React 18 + Vite
- HTTP client: Axios
- Styling: CSS Modules (no external CSS framework to keep it lean)
- Testing: Vitest + React Testing Library
- Container: multi-stage Dockerfile (build with node, serve with nginx:alpine)

---

## Docker Compose

**File**: `docker-compose.yml` at workspace root  
**Services**:
- `backend` — runs the Express API on port 3001
- `frontend` — runs Nginx on port 80, proxying `/api` to the backend service

**Volumes**:
- SQLite database file mounted to `./data/weather.db` for persistence across container restarts
