# Deployment Plan — Weather Dashboard

## Deployment Targets
- Cloud containers (AWS ECS/Fargate or equivalent container platform)
- Docker Compose for local and staging simulation

## Environments
| Environment | Branch | Purpose | Approval Required |
|-------------|--------|---------|-------------------|
| Local Dev | feature/* | Developer iteration | No |
| Staging | staging | Integration testing, demo | No (manual deploy) |
| Production | main | Live traffic | Yes (manual gate) |

## Deployment Path: Container-Based (ECS/Fargate)

```
Stage 2: Local scripts — docker compose up, test-all.sh, seed.sh
Stage 3: Local staging simulation — full docker compose matching prod topology
Stage 4: Cloud deployment — push images to ECR, deploy via ECS task definition
Stage 5: CONDITIONAL — CI/CD pipeline if automation desired later
Stage 6: SKIP — 2 environments only (staging + prod)
Stage 7: CONDITIONAL — operational readiness for production
```

## Infrastructure (IaC)
- **Tool**: Docker Compose (local/staging), manual ECS setup or CDK (cloud)
- **Container Registry**: AWS ECR (or Docker Hub for simplicity)
- **Compute**: ECS Fargate (serverless containers)
- **Storage**: EBS-backed volume for SQLite (or switch to RDS for prod scale)
- **Load Balancer**: ALB (Application Load Balancer) for HTTPS termination

## Database
- **Local/Staging**: SQLite (file in Docker volume)
- **Production**: SQLite (EFS mount) or upgrade to RDS PostgreSQL if scale demands
- **Migration**: Auto-migration on startup (`CREATE TABLE IF NOT EXISTS`)
- **Seed**: Script-based (`npm run seed`), optional for production

## Branch→Environment Mapping
| Branch | Environment | Trigger | Method |
|--------|-------------|---------|--------|
| feature/* | Local Dev | n/a | `docker compose up` |
| staging | Staging (cloud) | Manual push + script | `scripts/deploy-staging.sh` |
| main | Production (cloud) | Manual with approval | `scripts/deploy-prod.sh` |

## Automation Level
- **Local**: Fully scripted (docker-up.sh, test-all.sh, seed.sh)
- **Staging**: Manual with scripts (push to ECR + update task definition)
- **Production**: Manual with approval gate (same scripts, different config)

## Security Requirements
- No `0.0.0.0/0` inbound in security groups
- Backend port 3001 only accessible from ALB (not public)
- Frontend served via ALB on port 443 (HTTPS)
- SQLite file in non-public volume
- Secrets (if any future API keys) in AWS Secrets Manager

## Stage Execution Plan
- [x] Stage 0: Prerequisites — COMPLETE
- [ ] Stage 1: Environment Strategy — IN PROGRESS
- [ ] Stage 2: Local Scripts & Validation
- [ ] Stage 3: Staging Simulation Locally
- [ ] Stage 4: Staging Cloud Deployment
- [ ] Stage 5: CI/CD Pipeline — CONDITIONAL (manual for now)
- [ ] Stage 6: Multi-Environment — SKIP (2 envs only)
- [ ] Stage 7: Operational Readiness — CONDITIONAL
