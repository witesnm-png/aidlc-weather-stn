#!/usr/bin/env bash
set -euo pipefail

echo "=== Building Docker Images ==="

docker compose build

echo "=== Docker build complete ==="
