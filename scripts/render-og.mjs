// Renders the dev-only /og page to public/og-image.png with headless Chrome.
// Start the dev server first (npm run dev), then: npm run og
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const url = process.env.OG_URL ?? 'http://localhost:5173/og'
const profile = mkdtempSync(join(tmpdir(), 'og-chrome-'))

try {
  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-prefers-reduced-motion', // every bulb lit, nothing mid-animation
    `--user-data-dir=${profile}`,
    '--window-size=1200,630',
    '--virtual-time-budget=6000',
    '--screenshot=public/og-image.png',
    url,
  ], { stdio: 'inherit' })
  console.log('Wrote public/og-image.png')
} finally {
  rmSync(profile, { recursive: true, force: true })
}
