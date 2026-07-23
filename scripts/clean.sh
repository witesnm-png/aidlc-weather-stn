#!/usr/bin/env bash
set -euo pipefail

echo "=== Cleaning Weather Dashboard ==="

echo "--- Removing backend node_modules ---"
rm -rf backend/node_modules

echo "--- Removing frontend node_modules and dist ---"
rm -rf frontend/node_modules frontend/dist

echo "--- Removing local SQLite data ---"
rm -rf data/

echo "=== Clean complete ==="
