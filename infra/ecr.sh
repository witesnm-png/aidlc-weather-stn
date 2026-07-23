#!/usr/bin/env bash
set -euo pipefail

# Creates ECR repositories for both services.
# Run once during initial setup.

AWS_REGION="${AWS_REGION:-us-east-1}"

echo "=== Creating ECR Repositories ==="

aws ecr create-repository \
  --repository-name weather-dashboard/backend \
  --region "$AWS_REGION" \
  --image-scanning-configuration scanOnPush=true \
  --tags Key=project,Value=weather-dashboard \
  2>/dev/null || echo "Backend repo already exists"

aws ecr create-repository \
  --repository-name weather-dashboard/frontend \
  --region "$AWS_REGION" \
  --image-scanning-configuration scanOnPush=true \
  --tags Key=project,Value=weather-dashboard \
  2>/dev/null || echo "Frontend repo already exists"

echo "=== ECR Repositories Ready ==="
