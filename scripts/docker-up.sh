#!/usr/bin/env bash
set -euo pipefail

echo "=== Starting Weather Dashboard (Docker) ==="
docker compose up --build -d

echo ""
echo "Waiting for backend health check..."
until docker inspect --format='{{.State.Health.Status}}' weather-backend 2>/dev/null | grep -q "healthy"; do
  sleep 2
done

echo "Backend healthy."
echo ""
echo "=== Dashboard available at: http://localhost:3000 ==="
