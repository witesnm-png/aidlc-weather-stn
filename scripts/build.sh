#!/usr/bin/env bash
set -euo pipefail

echo "=== Building Weather Dashboard ==="

echo ""
echo "--- Backend: installing dependencies ---"
(cd backend && npm ci --silent)

echo ""
echo "--- Frontend: installing dependencies ---"
(cd frontend && npm ci --silent)

echo ""
echo "--- Frontend: building production bundle ---"
(cd frontend && npm run build)

echo ""
echo "=== Build complete ==="
