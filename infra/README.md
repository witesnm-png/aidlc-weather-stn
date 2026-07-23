# Infrastructure — Weather Dashboard

## Prerequisites

1. **AWS CLI** installed and configured (`aws configure`)
2. **Docker** running (images already built from Stage 3)
3. **Permissions**: ECR push, ECS deploy, ELBv2, EFS, CloudWatch Logs

## Initial Setup (run once)

```bash
# 1. Create ECR repositories
bash infra/ecr.sh

# 2. Create ECS cluster, ALB, EFS, and service
#    Use the AWS Console or adapt the task definition template:
#    - Create a Fargate cluster: weather-dashboard-staging
#    - Create an ALB with target group (port 80 → frontend container)
#    - Create EFS filesystem for SQLite persistence
#    - Register task definition from infra/ecs-task-definition.json
#    - Create ECS service using the task definition
```

## Deploy

```bash
# Deploy to staging (pushes current Docker images to ECR, updates ECS)
./scripts/deploy-staging.sh

# Validate
./scripts/e2e-test.sh http://<ALB_DNS>
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `AWS_REGION` | us-east-1 | AWS region |
| `AWS_ACCOUNT_ID` | auto-detected | AWS account ID |
| `ECS_CLUSTER` | weather-dashboard-staging | ECS cluster name |
| `ECS_SERVICE` | weather-dashboard | ECS service name |
| `IMAGE_TAG` | git short SHA | Image tag for ECR |
| `ALB_DNS` | auto-detected | ALB DNS for E2E tests |

## Architecture

```
Internet → ALB (port 80/443)
              → Frontend container (Nginx, port 80)
                    → /api/* proxy → Backend container (Express, port 3001)
                                        → SQLite on EFS mount (/data/weather.db)
```

## Task Definition

Template at `infra/ecs-task-definition.json`. Replace `${...}` placeholders
with your actual values before registering with ECS.
