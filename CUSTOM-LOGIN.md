# Custom sketchbook Login UI

Thin sketchbook skin on ZITADEL Login V2 (`apps/login`), powered by [`@mamajees/sketchbook`](https://www.npmjs.com/package/@mamajees/sketchbook) (gallery: [mamajees.github.io/mamajees-sketchbook](https://mamajees.github.io/mamajees-sketchbook/)). Upstream auth logic stays; Console branding (logo, colors, font, theme mode, texts, policies, IdPs) still applies at runtime — no redeploy to change brand tokens.

## Layout

| Path | Role |
|------|------|
| `@mamajees/sketchbook` | Design system: tokens, fonts, sketch utilities, RoughFilters, SketchCursors, gaze companions, doodlatar avatars, food doodle icons |
| `apps/login/src/components/login-sketch-scene.tsx` | Login food-scatter scene built from sketchbook icons |
| `apps/login/src/assets/doodles/` | Cool-cat APNG (not in the npm package) |
| `apps/login/src/styles/globals.scss` | Imports sketchbook CSS + thin `login-sketch.scss` polish |
| `scripts/sync-login-upstream.sh` | Merge upstream tag into **custom-login-dev** + rebuild image |
| `scripts/promote-custom-login.sh` | Fast-forward **custom-login** ← **custom-login-dev** after testing |

### Branches

| Branch | Role |
|--------|------|
| `custom-login` | Stable / deploy. Do **not** run upstream merges here. |
| `custom-login-dev` | Integration. Sync script merges release tags here (merge commits OK). |

Baseline: tag `v4.16.0`. Remotes: `upstream` = `zitadel/zitadel`, `origin` = [MamaJees/zitadel-mamajees](https://github.com/MamaJees/zitadel-mamajees).

## Build & deploy on this host

```bash
cd /home/server/ssd-raid/zitadel-mamajees
export npm_config_prefix="$HOME/.local/npm-global"   # avoid broken global prefix on this host
export NX_CLOUD_DISABLED=true
corepack enable
pnpm install --frozen-lockfile
pnpm nx run @zitadel/login:build --skip-nx-cache
docker build -t zitadel-login:v4.16.0-custom.5 apps/login
```

In `zitadel-compose/.env`:

```env
ZITADEL_VERSION=v4.16.0
ZITADEL_LOGIN_IMAGE=zitadel-login:v4.16.0-custom.5
```

Then recreate only the login service. Stock `zitadel-api` stays `ghcr.io/zitadel/zitadel:${ZITADEL_VERSION}`. Bump API and login together from the same upstream tag.

## Sync a newer ZITADEL release

```bash
./scripts/sync-login-upstream.sh vX.Y.Z 1   # merges into custom-login-dev + builds image
# test the image against staging / compose
./scripts/promote-custom-login.sh          # ff custom-login to match custom-login-dev
git push origin custom-login custom-login-dev
```

Resolve conflicts on `custom-login-dev` (keep sketchbook imports under `apps/login` and `CUSTOM-LOGIN.md`).

## Theme

- Design language comes from `@mamajees/sketchbook` (paper, accent, boil, cursors, fonts).
- **Light:** paper background, sun scene, coral squiggle under headings.
- **Dark:** moon + stars scene.
- Console light/dark/auto and logo/colors still override ZITADEL theme CSS vars used by buttons/backgrounds.
- `prefers-reduced-motion: reduce` disables boil (package + `SketchAnimateProvider`).
- User markers are doodlatar avatars (seeded by login name). Password/OTP fields use `SketchFieldCompanion` (caret follow; look-away when a password is revealed).
- Shar Mouse cursors + “cursors by shar” credit ship via `SketchCursors` (see package ATTRIBUTION.md).

## Flutter (system browser PKCE)

No BFF. Use a **Native** app in Console:

1. Redirect URI: custom scheme (RFC 8252), e.g. `com.example.app:/callback` (plus `http://localhost:...` only with Dev Mode).
2. Authorization Code + PKCE; enable refresh token if you need silent renew.
3. Open login with system browser / Custom Tabs (`flutter_web_auth_2` / `oidc`), not an embedded WebView of the IdP.
4. Users see this branded Login UI, then return to the app via the redirect.

## Out of scope

Native in-app Session API BFF, forking sketchbook tokens into this repo, changing Traefik or `zitadel-api`.
