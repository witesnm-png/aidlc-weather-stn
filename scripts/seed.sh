#!/usr/bin/env bash
set -euo pipefail

echo "=== Seeding Database ==="
(cd backend && node --experimental-sqlite src/seed.js)
echo "=== Done ==="
