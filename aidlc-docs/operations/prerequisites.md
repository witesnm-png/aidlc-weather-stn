# Stage 0: Prerequisites — Validated ✅

## Test Suite
- **Backend Framework**: Jest 29 + Supertest 6
- **Frontend Framework**: Vitest 1.3 + React Testing Library 14
- **Total tests**: 32
- **Breakdown**: Unit (8), Integration/API (11), Component (13)
- **Pass rate**: 100% (verified 2026-07-23)
- **Commands**: `cd backend && npm run test:run` / `cd frontend && npm test`

## Project Structure
- **Layout**: Two-unit (backend/ + frontend/) at workspace root
- **Decision**: Keep as-is — clean separation, each with own Dockerfile and package.json
- **Shared**: docker-compose.yml, scripts/, README.md at root

## Database Strategy
- **All environments**: SQLite via Node.js built-in `node:sqlite`
- **File location**: `/data/weather.db` (Docker volume) or `./data/weather.db` (local)
- **Migration**: Inline `CREATE TABLE IF NOT EXISTS` on startup (auto-migrating)
- **Rationale**: Single-user prototype, SQLite is sufficient for all environments

## Seed Data
- **Strategy**: Script-based (`backend/src/seed.js`)
- **Command**: `cd backend && npm run seed`
- **Cities**: London, Tokyo, New York (3 defaults for demos)
- **Idempotent**: Safe to run multiple times — skips existing cities

## Containerization
- **Backend**: `node:22-alpine`, port 3001, health check at `/health`
- **Frontend**: Multi-stage (`node:20-alpine` build → `nginx:alpine` serve), port 3000
- **Compose**: `docker-compose.yml` orchestrates both + SQLite volume
- **Verified**: Both containers healthy and serving (2026-07-23)

## Build System
- **Backend**: `npm install` (no compile step)
- **Frontend**: `npm install && npm run build` (Vite → static bundle)
- **Docker**: `docker compose up --build`
- **Wrapper scripts**: `scripts/build.sh`, `scripts/test-all.sh`, `scripts/seed.sh`, `scripts/docker-up.sh`
- **Verified**: All working (2026-07-23)

## Gate Criteria
- [x] Automated test suite exists
- [x] All tests pass (100% pass rate, 32/32)
- [x] Project structure documented
- [x] Seed data strategy defined (script-based, 3 demo cities)
- [x] Build system works (npm + vite + docker compose verified)
