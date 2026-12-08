#!/usr/bin/env bash
# Fast-forward custom-login to match custom-login-dev after a successful sync/test.
# Usage: ./scripts/promote-custom-login.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

git switch custom-login-dev
DEV_SHA="$(git rev-parse HEAD)"

git switch custom-login
git merge --ff-only custom-login-dev

echo
echo "custom-login is now at ${DEV_SHA} (same as custom-login-dev)."
echo "Push both: git push origin custom-login custom-login-dev"
