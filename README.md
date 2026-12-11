# forms-viewer

The site that shows published Flowrunner forms on the forms domain, deployed to Cloudflare as a Worker with static assets.

The page itself lives in the Console repo (`packages/forms-viewer`) and ships to npm as `@flowrunner/forms-viewer`.
This repo only pins a version and adds the environment's Console address.

## Cloudflare

A Worker with static assets, connected to this repo (Workers Builds). No Worker code runs; `wrangler.jsonc` holds
the settings.

| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` (the Worker name comes from `wrangler.jsonc`; another environment's Worker adds `--name <its name>`) |
| Build variable `CONSOLE_URL` | the Console this site reads forms from: `https://dev.flowrunner.ai` for dev, `https://app.flowrunner.ai` for prod |

No trailing slash in `CONSOLE_URL`; the build fails without a valid one. Response headers come from the package's
`_headers`. Every form address is answered with `index.html` (status 200, address kept) by
`not_found_handling: "single-page-application"` in `wrangler.jsonc`; the build drops the package's `_redirects`,
which is the Cloudflare Pages way of doing the same and is rejected by Workers.

After the site is live, the Console's forms address must be set to this site's origin, so form links point here.

## Updating

1. A new `@flowrunner/forms-viewer` version is published from the Console repo.
2. Here: `npm install --save-exact @flowrunner/forms-viewer@<version>`, commit `package.json` and
   `package-lock.json`, push. Cloudflare rebuilds.

## Local check

```
npm ci
CONSOLE_URL=http://localhost:3000 npm run build
npx wrangler dev --ip 127.0.0.1 --port 8788
```
