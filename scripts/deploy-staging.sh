#!/usr/bin/env bash
set -euo pipefail

# Deploy to AWS ECS Fargate (staging environment)
# Prerequisites:
#   - AWS CLI configured with appropriate permissions
#   - ECR repositories created (run infra/ecr.sh once)
#   - ECS cluster, service, ALB created (see infra/ directory)
#
# Usage: ./scripts/deploy-staging.sh

AWS_REGION="${AWS_REGION:-us-east-1}"
AWS_ACCOUNT_ID="${AWS_ACCOUNT_ID:-$(aws sts get-caller-identity --query Account --output text)}"
CLUSTER_NAME="${ECS_CLUSTER:-weather-dashboard-staging}"
SERVICE_NAME="${ECS_SERVICE:-weather-dashboard}"
IMAGE_TAG="${IMAGE_TAG:-$(git rev-parse --short HEAD)}"

ECR_BACKEND="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/weather-dashboard/backend"
ECR_FRONTEND="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/weather-dashboard/frontend"

echo "=== Deploying Weather Dashboard to Staging ==="
echo "  Region:  $AWS_REGION"
echo "  Cluster: $CLUSTER_NAME"
echo "  Tag:     $IMAGE_TAG"
echo ""

# Step 1: Authenticate Docker to ECR
echo "[1/5] Logging in to ECR..."
aws ecr get-login-password --region "$AWS_REGION" | \
  docker login --username AWS --password-stdin "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"

# Step 2: Tag and push images (SAME images that passed Stage 3)
echo ""
echo "[2/5] Pushing backend image..."
docker tag aidlc-weather-stn-backend:latest "${ECR_BACKEND}:${IMAGE_TAG}"
docker tag aidlc-weather-stn-backend:latest "${ECR_BACKEND}:latest"
docker push "${ECR_BACKEND}:${IMAGE_TAG}"
docker push "${ECR_BACKEND}:latest"

echo ""
echo "[3/5] Pushing frontend image..."
docker tag aidlc-weather-stn-frontend:latest "${ECR_FRONTEND}:${IMAGE_TAG}"
docker tag aidlc-weather-stn-frontend:latest "${ECR_FRONTEND}:latest"
docker push "${ECR_FRONTEND}:${IMAGE_TAG}"
docker push "${ECR_FRONTEND}:latest"

# Step 3: Force new deployment
echo ""
echo "[4/5] Updating ECS service (force new deployment)..."
aws ecs update-service \
  --cluster "$CLUSTER_NAME" \
  --service "$SERVICE_NAME" \
  --force-new-deployment \
  --region "$AWS_REGION" \
  --query 'service.serviceName' \
  --output text

# Step 4: Wait for service stability
echo ""
echo "[5/5] Waiting for service to stabilize..."
aws ecs wait services-stable \
  --cluster "$CLUSTER_NAME" \
  --services "$SERVICE_NAME" \
  --region "$AWS_REGION"

echo ""
echo "=== Deployment complete ==="
echo ""

# Get the ALB endpoint (assumes it's tagged or known)
ALB_DNS="${ALB_DNS:-$(aws elbv2 describe-load-balancers --names weather-dashboard-alb --region "$AWS_REGION" --query 'LoadBalancers[0].DNSName' --output text 2>/dev/null || echo 'UNKNOWN')}"
echo "Staging endpoint: http://${ALB_DNS}"
echo ""
echo "Run E2E tests: ./scripts/e2e-test.sh http://${ALB_DNS}"
