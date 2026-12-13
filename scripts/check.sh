#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> lint"
npm run lint

echo "==> test"
npm test

echo "==> 全部通過"
