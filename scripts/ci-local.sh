#!/usr/bin/env bash
set -euo pipefail

echo "============================================="
echo "  Weather Dashboard — Local CI Pipeline"
echo "============================================="
echo ""

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT_DIR"

echo "[1/6] Build..."
bash scripts/build.sh

echo ""
echo "[2/6] Unit & Integration Tests..."
bash scripts/test-all.sh

echo ""
echo "[3/6] Docker Build..."
bash scripts/docker-build.sh

echo ""
echo "[4/6] Docker Run..."
bash scripts/docker-run.sh

echo ""
echo "[5/6] E2E Smoke Tests..."
bash scripts/e2e-test.sh http://localhost:3000

echo ""
echo "[6/6] Cleanup containers..."
docker compose down

echo ""
echo "============================================="
echo "  LOCAL CI PIPELINE — ALL PASSED ✅"
echo "============================================="
