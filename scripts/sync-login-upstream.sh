#!/usr/bin/env bash
# Merge an upstream ZITADEL release tag into custom-login-dev, then build a login image.
# Deploy branch custom-login stays clean until you promote: ./scripts/promote-custom-login.sh
# Usage: ./scripts/sync-login-upstream.sh v4.17.0 [custom-build-number]
set -euo pipefail

TAG="${1:?upstream tag required, e.g. v4.17.0}"
BUILD="${2:-1}"
DEV_BRANCH="custom-login-dev"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! git remote get-url upstream >/dev/null 2>&1; then
  git remote add upstream https://github.com/zitadel/zitadel.git
fi

git fetch upstream tag "${TAG}" --no-tags
# Shallow clones often need more history for a clean merge:
git fetch upstream tag "${TAG}" --deepen=500 2>/dev/null || true

git switch "${DEV_BRANCH}"
git switch -c "update-login-${TAG}"

git merge --no-ff "${TAG}" -m "chore(login): merge upstream ${TAG} into ${DEV_BRANCH}"

# This host may lack a working Go toolchain; login only needs proto+client+login.
export NX_CLOUD_DISABLED=true
export npm_config_prefix="${npm_config_prefix:-$HOME/.local/npm-global}"
corepack enable
pnpm install --frozen-lockfile || pnpm install
pnpm nx run @zitadel/login:build --skip-nx-cache

IMAGE="zitadel-login:${TAG}-custom.${BUILD}"
docker build -t "${IMAGE}" apps/login

git switch "${DEV_BRANCH}"
git merge --ff-only "update-login-${TAG}"
git branch -d "update-login-${TAG}"

echo
echo "Built ${IMAGE} on ${DEV_BRANCH}"
echo "Test the image, then promote: ./scripts/promote-custom-login.sh"
echo "Set ZITADEL_LOGIN_IMAGE=${IMAGE} in zitadel-compose/.env and recreate zitadel-login."
echo "Keep ZITADEL_VERSION=${TAG} for zitadel-api when you adopt this login build."
