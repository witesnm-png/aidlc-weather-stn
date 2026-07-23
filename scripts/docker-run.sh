#!/usr/bin/env bash
set -euo pipefail

echo "=== Starting Docker Containers ==="

docker compose up -d

echo ""
echo "Waiting for backend health check..."
for i in {1..30}; do
  STATUS=$(docker inspect --format='{{.State.Health.Status}}' weather-backend 2>/dev/null || echo "starting")
  if [ "$STATUS" = "healthy" ]; then
    echo "Backend healthy."
    break
  fi
  if [ "$i" -eq 30 ]; then
    echo "ERROR: Backend did not become healthy within 60s"
    docker compose logs backend
    exit 1
  fi
  sleep 2
done

echo ""
echo "Verifying frontend responds..."
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ || echo "000")
if [ "$HTTP_CODE" != "200" ]; then
  echo "ERROR: Frontend returned HTTP $HTTP_CODE"
  docker compose logs frontend
  exit 1
fi

echo "Frontend responding (HTTP 200)."
echo ""
echo "=== Docker run complete — dashboard at http://localhost:3000 ==="
