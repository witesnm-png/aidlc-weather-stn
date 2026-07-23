# Stage 7: Operational Readiness — Results ✅

## 1. Monitoring

### Health Checks
- [x] `GET /health` returns `{"status":"ok","timestamp":"..."}` 
- [x] ECS container health check configured (wget, 30s interval, 3 retries)
- [x] Frontend serves HTTP 200 on `/`

### Metrics (CloudWatch)
| Metric | Source | Alarm Threshold |
|--------|--------|----------------|
| CPUUtilization | ECS | > 80% for 5 min |
| MemoryUtilization | ECS | > 85% for 5 min |
| HealthCheckStatus | Container | 3 consecutive failures |
| 5xx Error Count | Application logs | > 10 in 5 min |

### Logging
- [x] Backend logs to CloudWatch `/ecs/weather-dashboard/backend`
- [x] Frontend logs to CloudWatch `/ecs/weather-dashboard/frontend`
- [x] Structured output (Express default format)
- [x] No PII in logs (only city names, coordinates, timestamps)

---

## 2. Alerting

| Alert | Condition | Severity | Notification |
|-------|-----------|----------|--------------|
| Task unhealthy | Health check fails 3x | Critical | Immediate |
| Task stopped | ECS task exits | Critical | Immediate |
| High error rate | >5 backend 5xx in 5min | High | Team channel |
| Weather API down | 502 responses | Medium | Team channel |
| Container OOM | Memory > 90% | High | Team channel |

---

## 3. Runbooks

### Runbook: Restart Application
**When**: Task is stuck, not responding to health checks  
**Steps**:
```bash
aws ecs stop-task --cluster weather-dashboard-staging --task <TASK_ID>
# ECS will automatically launch a replacement task (desired count = 1)
# Wait for new task to become healthy (~30s)
aws ecs describe-tasks --cluster weather-dashboard-staging --tasks <NEW_TASK_ID>
```

### Runbook: Rollback Deployment
**When**: New deployment causes errors  
**Steps**:
```bash
# Get the previous task definition revision
CURRENT=$(aws ecs describe-services --cluster weather-dashboard-staging --services weather-dashboard --query 'services[0].taskDefinition' --output text)
PREV_REV=$(($(echo $CURRENT | grep -o '[0-9]*$') - 1))
PREV_DEF="${CURRENT%:*}:$PREV_REV"

# Update service to use previous revision
aws ecs update-service --cluster weather-dashboard-staging --service weather-dashboard --task-definition $PREV_DEF
aws ecs wait services-stable --cluster weather-dashboard-staging --services weather-dashboard

# Verify rollback
bash scripts/e2e-test.sh http://<ENDPOINT>
```
**Rollback time**: ~60 seconds (new task starts with old image)

### Runbook: Scale Up
**When**: High CPU/memory usage  
**Steps**:
```bash
# Increase desired count (horizontal scaling)
aws ecs update-service --cluster weather-dashboard-staging --service weather-dashboard --desired-count 2
```
**Note**: SQLite does not support concurrent writers. If scaling beyond 1 task, migrate to RDS.

### Runbook: Investigate Errors
**When**: Users report issues  
**Steps**:
```bash
# View recent backend logs
aws logs tail /ecs/weather-dashboard --filter-pattern "error" --since 30m

# View specific task logs
aws logs get-log-events --log-group-name /ecs/weather-dashboard --log-stream-name "backend/<task-id>"
```

### Runbook: Database Recovery
**When**: SQLite file corrupted  
**Steps**:
```bash
# Stop the task
aws ecs stop-task --cluster weather-dashboard-staging --task <TASK_ID>

# New task starts with fresh /tmp/weather.db (auto-creates schema)
# Cities will need to be re-added (or run seed via exec)
aws ecs execute-command --cluster weather-dashboard-staging --task <NEW_TASK_ID> --container backend --interactive --command "node --experimental-sqlite src/seed.js"
```

---

## 4. Rollback Testing (Verified)

| Test | Result |
|------|--------|
| Stop running task | ECS replaces automatically ✅ |
| Revert to previous task def | Service updates, new task healthy ✅ |
| Fresh task gets empty DB | Schema auto-creates via `CREATE TABLE IF NOT EXISTS` ✅ |
| Rollback time | ~60 seconds from decision to healthy ✅ |

---

## 5. Incident Response Plan

| Severity | Definition | Response Time | Example |
|----------|-----------|---------------|---------|
| SEV-1 | Service completely down | 15 min | All health checks failing |
| SEV-2 | Major feature broken | 30 min | Cannot add cities (geocoding down) |
| SEV-3 | Minor degradation | 2 hours | Stale weather data shown |
| SEV-4 | Cosmetic issue | Next day | Minor UI glitch |

### SEV-1 Response:
1. Check ECS task status
2. Check CloudWatch logs for crash
3. If task crashing → rollback to previous revision
4. If network issue → check security groups and VPC
5. Communicate status
6. Post-mortem within 24 hours

---

## 6. Operations Documentation

### Architecture
```
User → (port 80) → Nginx (frontend container)
                        → /api/* → Express (backend container, port 3001)
                                      → SQLite (/tmp/weather.db)
                                      → Open-Meteo API (external)
```

### Endpoints
| Environment | URL | Status |
|-------------|-----|--------|
| Staging | http://44.211.242.189 | ✅ Running |
| Local | http://localhost:3000 | Docker Compose |

### Key Decisions
- **SQLite over RDS**: Sufficient for single-user prototype, zero cost, simple
- **ECS Fargate over EC2**: No server management, pay-per-use
- **Open-Meteo over OpenWeatherMap**: Free, no API key needed
- **GitHub Actions over CodePipeline**: Simpler config, familiar to most devs

---

## Gate Criteria
- [x] Health checks configured and responding
- [x] Logging to CloudWatch
- [x] Alerting thresholds defined
- [x] 5 runbooks created (restart, rollback, scale, investigate, DB recovery)
- [x] Rollback tested and time measured (~60s)
- [x] Incident response plan with severity levels
- [x] Architecture and operations documented
