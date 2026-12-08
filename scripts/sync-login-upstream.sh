#!/usr/bin/env bash
# Merge an upstream ZITADEL release tag into custom-login, then build a login image.
# Usage: ./scripts/sync-login-upstream.sh v4.17.0 [custom-build-number]
set -euo pipefail

TAG="${1:?upstream tag required, e.g. v4.17.0}"
BUILD="${2:-1}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! git remote get-url upstream >/dev/null 2>&1; then
  git remote add upstream https://github.com/zitadel/zitadel.git
fi

git fetch upstream --tags --force
git switch custom-login
git switch -c "update-login-${TAG}"

git merge --no-ff "${TAG}" -m "chore(login): merge upstream ${TAG}"

# This host may lack a working Go toolchain; login only needs proto+client+login.
export NX_CLOUD_DISABLED=true
export npm_config_prefix="${npm_config_prefix:-$HOME/.local/npm-global}"
corepack enable
pnpm install --frozen-lockfile || pnpm install
pnpm nx run @zitadel/login:build --skip-nx-cache

IMAGE="zitadel-login:${TAG}-custom.${BUILD}"
docker build -t "${IMAGE}" apps/login

echo
echo "Built ${IMAGE}"
echo "Set ZITADEL_LOGIN_IMAGE=${IMAGE} in zitadel-compose/.env and recreate zitadel-login."
echo "Keep ZITADEL_VERSION=${TAG} for zitadel-api when you adopt this login build."
