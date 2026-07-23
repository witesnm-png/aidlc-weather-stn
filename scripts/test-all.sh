#!/usr/bin/env bash
set -euo pipefail

echo "=== Running All Tests ==="

echo ""
echo "--- Backend tests (Jest) ---"
(cd backend && npm run test:run)

echo ""
echo "--- Frontend tests (Vitest) ---"
(cd frontend && npm test)

echo ""
echo "=== All tests passed ==="
