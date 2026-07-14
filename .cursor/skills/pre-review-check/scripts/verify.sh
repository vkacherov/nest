#!/bin/bash
set -e
echo "Running build..."
npm run build
echo "Running scoped tests..."
env -u NO_COLOR npm run test -- --grep "LegacyRouteConverter"
echo "Running CI-equivalent lint..."
npm run lint:ci
echo "All real gates passed."