// Builds the forms site for Cloudflare Pages: the pinned @flowrunner/forms-viewer files plus this environment's
// config.js. Set CONSOLE_URL in the Pages project (Production: the prod Console, Preview: the dev Console).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const site = path.join(root, 'node_modules/@flowrunner/forms-viewer/site')
const out = path.join(root, 'dist')

const consoleUrl = (process.env.CONSOLE_URL || '').trim()

if (!/^https?:\/\/[^/\s]+$/.test(consoleUrl)) {
  console.error(`CONSOLE_URL must be the Console origin with no path or trailing slash, e.g. https://app.flowrunner.ai (got "${ consoleUrl }")`)
  process.exit(1)
}

if (!fs.existsSync(site)) {
  console.error('@flowrunner/forms-viewer is not installed; run npm ci first')
  process.exit(1)
}

fs.rmSync(out, { recursive: true, force: true })
fs.cpSync(site, out, { recursive: true })
fs.writeFileSync(path.join(out, 'config.js'),
  `window.FLOWRUNNER_FORM_VIEWER_CONFIG = Object.freeze({ consoleUrl: ${ JSON.stringify(consoleUrl) } })\n`)

const { version } = JSON.parse(fs.readFileSync(path.join(site, '../package.json'), 'utf8'))

console.log(`forms-viewer ${ version } -> dist/ (consoleUrl ${ consoleUrl })`)
