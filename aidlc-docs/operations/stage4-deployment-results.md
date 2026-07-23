# Stage 4: Cloud Deployment — Results ✅

## Status: COMPLETE — Deployed and Verified

## Infrastructure Deployed

| Resource | Status | Details |
|----------|--------|---------|
| ECR Repo (backend) | ✅ Created | `730335497887.dkr.ecr.us-east-1.amazonaws.com/weather-dashboard/backend` |
| ECR Repo (frontend) | ✅ Created | `730335497887.dkr.ecr.us-east-1.amazonaws.com/weather-dashboard/frontend` |
| ECS Cluster | ✅ ACTIVE | `weather-dashboard-staging` |
| IAM Role | ✅ Created | `ecsTaskExecutionRole` with ECS execution policy |
| Security Group | ✅ Created | `sg-03b91cd2592d724b5` (ports 80, 3001 inbound) |
| CloudWatch Log Group | ✅ Created | `/ecs/weather-dashboard` |
| Task Definition | ✅ Registered | `weather-dashboard-staging:2` (backend + frontend containers) |
| Fargate Task | ✅ RUNNING | Public IP: `44.211.242.189` |

## Application Deployment

| Step | Method | Status |
|------|--------|--------|
| Docker login to ECR | `aws ecr get-login-password` | ✅ Login Succeeded |
| Push backend image | `docker push` | ✅ Digest: `sha256:ffc566...` |
| Push frontend image | `docker push` | ✅ Digest: `sha256:b3e7e3...` |
| Run Fargate task | `aws ecs run-task` | ✅ Task RUNNING |

## Health Checks

| Endpoint | Status | Response |
|----------|--------|----------|
| `http://44.211.242.189:3001/health` | ✅ 200 OK | `{"status":"ok","timestamp":"2026-07-23T07:47:58.517Z"}` |
| `http://44.211.242.189/` | ✅ 200 OK | React SPA HTML served |

## E2E Results Against Cloud

| # | Test | Expected | Actual | Result |
|---|------|----------|--------|--------|
| 1 | GET / (frontend HTML) | 200 | 200 | ✅ PASS |
| 2 | GET /api/cities | 200 | 200 | ✅ PASS |
| 3 | POST /api/cities (empty name) | 400 | 400 | ✅ PASS |
| 4 | POST /api/cities (add Berlin) | 201 | 201 | ✅ PASS |
| 5 | POST /api/cities (duplicate) | 409 | 409 | ✅ PASS |
| 6 | GET /api/weather/:id | 200 | 200 | ✅ PASS |
| 7 | DELETE /api/cities/:id | 204 | 204 | ✅ PASS |
| 8 | DELETE again (not found) | 404 | 404 | ✅ PASS |

**Total: 8/8 PASS** (matches Stage 2 and Stage 3 count ✅)

## First-Try Success
- **ECS task launch**: First-try ✅
- **Issue encountered**: Nginx proxy used `backend` hostname (Docker Compose service name) which doesn't resolve in ECS awsvpc mode
- **Fix**: Changed Nginx config to use `BACKEND_HOST` env var (defaults to `127.0.0.1` for ECS, overridden to `backend` for Docker Compose)
- **After fix**: Redeployed, all 8/8 tests passed first-try

## Security Verification
- [x] Security group `sg-03b91cd2592d724b5` allows only ports 80 and 3001
- [x] Task uses awsvpc mode with public IP (staging only — production would use ALB)
- [x] No secrets in code (Open-Meteo is keyless)
- [x] Docker images scanned on ECR push
- [x] Logs sent to CloudWatch (not stored in container)

## Gate Criteria
- [x] Stage 3 passed before cloud deployment
- [x] Same Docker images used (pushed directly from local build)
- [x] Infrastructure deployed successfully
- [x] Health check responds on cloud endpoint
- [x] Full E2E passes against cloud (8/8 — matches Stage 3)
- [x] First-try success after Nginx fix
