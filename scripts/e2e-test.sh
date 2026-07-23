#!/usr/bin/env bash
set -euo pipefail

# E2E smoke test against a running instance
# Usage: ./scripts/e2e-test.sh [BASE_URL]
# Defaults to http://localhost:3000

BASE_URL="${1:-http://localhost:3000}"
PASS=0
FAIL=0

echo "=== E2E Smoke Tests against $BASE_URL ==="
echo ""

# Helper function
assert_status() {
  local METHOD="$1"
  local ENDPOINT="$2"
  local EXPECTED="$3"
  local DESC="$4"
  local BODY="${5:-}"

  if [ -n "$BODY" ]; then
    ACTUAL=$(curl -s -o /dev/null -w "%{http_code}" -X "$METHOD" \
      -H "Content-Type: application/json" -d "$BODY" "$BASE_URL$ENDPOINT")
  else
    ACTUAL=$(curl -s -o /dev/null -w "%{http_code}" -X "$METHOD" "$BASE_URL$ENDPOINT")
  fi

  if [ "$ACTUAL" = "$EXPECTED" ]; then
    echo "  PASS: $DESC (HTTP $ACTUAL)"
    PASS=$((PASS + 1))
  else
    echo "  FAIL: $DESC — expected $EXPECTED, got $ACTUAL"
    FAIL=$((FAIL + 1))
  fi
}

echo "--- Health & Frontend ---"
assert_status GET "/api/cities" "200" "GET /api/cities returns 200"
assert_status GET "/" "200" "GET / serves frontend HTML"

echo ""
echo "--- City CRUD ---"
assert_status POST "/api/cities" "400" "POST /api/cities with empty body returns 400" '{"name":""}'
assert_status POST "/api/cities" "201" "POST /api/cities with valid name returns 201" '{"name":"Berlin"}'
assert_status POST "/api/cities" "409" "POST /api/cities duplicate returns 409" '{"name":"Berlin"}'

# Get the city id for subsequent tests
CITY_ID=$(curl -s "$BASE_URL/api/cities" | grep -o '"id":[0-9]*' | tail -1 | cut -d: -f2)

if [ -n "$CITY_ID" ]; then
  echo ""
  echo "--- Weather ---"
  assert_status GET "/api/weather/$CITY_ID" "200" "GET /api/weather/$CITY_ID returns 200"

  echo ""
  echo "--- Delete ---"
  assert_status DELETE "/api/cities/$CITY_ID" "204" "DELETE /api/cities/$CITY_ID returns 204"
  assert_status DELETE "/api/cities/$CITY_ID" "404" "DELETE same city again returns 404"
else
  echo "  SKIP: Could not determine city ID for weather/delete tests"
  FAIL=$((FAIL + 1))
fi

echo ""
echo "=== Results: $PASS passed, $FAIL failed ==="

if [ "$FAIL" -gt 0 ]; then
  exit 1
fi
