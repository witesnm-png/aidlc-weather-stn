# Stage 3: Staging Simulation — Results ✅

## Path: ECS Container (Docker Compose)

### Simulation Setup
- **Target**: AWS ECS Fargate (container-based)
- **Simulation**: Docker Compose with production-like topology
- **Machine**: Windows 10 + Docker Desktop
- **Differentiation from Stage 2**: Clean-slate rebuild, internal health check (docker exec), seed via container exec, MIME type validation, SPA fallback verification

### Clean-Slate First-Try Sequence
1. `docker compose down -v` — removed all containers, volumes, networks ✅
2. Deleted `./data/` directory — fresh filesystem ✅
3. `docker compose up --build -d` — first-try success ✅
4. Backend health check — healthy within 30s ✅
5. Frontend started after backend healthy ✅

### Simulation Checks (Stage 3 differentiators)

| Check | Result |
|-------|--------|
| Internal health (docker exec wget) | `{"status":"ok"}` ✅ |
| Frontend serves HTML (correct Content-Type) | `text/html` ✅ |
| JS assets served with correct MIME | `application/javascript` ✅ |
| CSS assets served with correct MIME | `text/css` ✅ |
| SPA fallback (unknown route → index.html) | HTTP 200, contains `id="root"` ✅ |
| Seed via container exec | 3 cities inserted ✅ |
| Seeded cities accessible via API | London, Tokyo, New York returned ✅ |
| API proxy through Nginx | `/api/*` correctly proxied to backend ✅ |

### E2E Results
- **Tests run**: 8
- **Tests pass**: 8 (matches Stage 2 count ✅)
- **Target URL**: http://localhost:3000
- **First-try success**: Yes — no retries needed

### First-Try Success
- All scripts and containers passed on first attempt: **Yes** ✅
- No fixes required between Stage 2 and Stage 3

## ECS Path Gate
- [x] Docker images build from clean state
- [x] Containers start on first try (no retry)
- [x] Backend responds to internal health check (docker exec)
- [x] Frontend serves static assets with correct MIME types
- [x] Nginx SPA fallback works
- [x] Nginx API proxy works
- [x] Seed data loads via container exec
- [x] Full E2E passes against containers (8/8 tests)
- [x] First-try success (no retries needed)
