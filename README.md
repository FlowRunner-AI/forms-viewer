# forms-viewer

The site that shows published Flowrunner forms on the forms domain, deployed with Cloudflare Pages.

The page itself lives in the Console repo (`packages/forms-viewer`) and ships to npm as `@flowrunner/forms-viewer`.
This repo only pins a version and adds the environment's Console address.

## Cloudflare Pages

| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Env var `CONSOLE_URL` (Production) | `https://app.flowrunner.ai` |
| Env var `CONSOLE_URL` (Preview) | the dev Console address |

No trailing slash in `CONSOLE_URL`; the build fails without a valid one. Response headers and the rewrite that
serves every form address come from the package (`_headers`, `_redirects`).

After the site is live, the Console's forms address must be set to this site's origin, so form links point here.

## Updating

1. A new `@flowrunner/forms-viewer` version is published from the Console repo.
2. Here: `npm install --save-exact @flowrunner/forms-viewer@<version>`, commit `package.json` and
   `package-lock.json`, push. Cloudflare rebuilds.

## Local check

```
npm ci
CONSOLE_URL=http://localhost:3000 npm run build
npx wrangler pages dev dist --ip 127.0.0.1 --port 8788
```
