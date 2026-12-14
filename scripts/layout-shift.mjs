// Layout-shift harness: loads every route cold on Slow 4G at 390px and 1440px,
// records each layout shift with the elements that moved, and saves a video.
//
//   node scripts/layout-shift.mjs <label> [baseUrl] [routeFilter]
//
// Writes out/layout-shift/<label>/{report.md,shifts.json,*.webm}.
import { mkdir, rename, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { chromium } from 'playwright-core'

const label = process.argv[2] ?? 'before'
const baseUrl = process.argv[3] ?? 'http://localhost:3456'
const filter = process.argv[4]
const outDir = path.join('out', 'layout-shift', label)

const blogSlugs = [
  'audit-informatique-lyon-processus-automatisation',
  'automatiser-processus-n8n-sans-boite-noire',
  'creer-site-web-lyon-qui-aide-prendre-contact',
  'heberger-n8n-cloud-ou-serveur',
  'n8n-ou-make-pme',
  'prix-automatisation-n8n',
  'prix-site-vitrine-lyon',
]
const caseSlugs = [
  'petit-nid',
  'electreau-lyon',
  'chez-viko',
  'quoiporter',
  'arttent',
  'mara-lingerie',
]

const routes = [
  '/',
  '/services',
  '/services/application-web-sur-mesure-lyon',
  '/services/audit-informatique-lyon',
  '/services/automatisation-n8n-lyon',
  '/services/creation-site-web-lyon',
  '/services/formation-ia-lyon',
  '/realisations',
  ...caseSlugs.map((s) => `/realisations/${s}`),
  '/blog',
  ...blogSlugs.map((s) => `/blog/${s}`),
  '/jobs',
  '/quoiporter',
  '/quoiporter/support',
  '/quoiporter/confidentialite',
  '/confidentialite',
  '/mentions-legales',
  '/does-not-exist',
]

const widths = {
  mobile: {
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  },
  desktop: { viewport: { width: 1440, height: 900 } },
}

// Flows run after the load settles; shifts they cause are tagged phase "flow".
const flows = {
  '/': {
    mobile: [openMobileMenu, submitEmptyContactForm],
    desktop: [hoverNavLinks, submitEmptyContactForm],
  },
  '/services': { desktop: [hoverNavLinks] },
}

async function openMobileMenu(page) {
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
  await page.waitForTimeout(1500)
  await page.getByRole('button', { name: 'Fermer le menu' }).click()
  await page.waitForTimeout(1500)
}

async function hoverNavLinks(page) {
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(500)
  const nav = page.getByRole('navigation', { name: 'Navigation principale' })
  const links = nav.getByRole('link')
  for (let i = 0; i < (await links.count()); i++) {
    await links.nth(i).hover()
    await page.waitForTimeout(400)
  }
  await page.mouse.move(5, 5)
  await page.waitForTimeout(800)
}

async function submitEmptyContactForm(page) {
  const submit = page.locator('form button[type=submit]')
  await submit.scrollIntoViewIfNeeded()
  await page.waitForTimeout(2500) // let scroll entrances and the bot timer pass
  await page.evaluate(() => (window.__phaseStart = performance.now()))
  await submit.click()
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(2000)
}

const observer = () => {
  window.__phase = 'load'
  window.__shifts = []
  window.__inputs = []
  const describe = (el) => {
    if (!el || el.nodeType !== 1) return el?.nodeName ?? '?'
    let s = el.tagName.toLowerCase()
    if (el.id) s += `#${el.id}`
    const cls = [...el.classList].slice(0, 3)
    if (cls.length) s += '.' + cls.join('.')
    if (el.dataset?.testid) s += `[data-testid=${el.dataset.testid}]`
    return s
  }
  const selectorPath = (node) => {
    const el = node?.nodeType === 1 ? node : node?.parentElement
    const parts = []
    let cur = el
    for (let i = 0; cur && i < 3; i++, cur = cur.parentElement) {
      parts.unshift(describe(cur))
    }
    return parts.join(' > ')
  }
  const flash = (r) => {
    const box = document.createElement('div')
    Object.assign(box.style, {
      position: 'fixed',
      left: `${r.x}px`,
      top: `${r.y}px`,
      width: `${r.width}px`,
      height: `${r.height}px`,
      outline: '3px solid red',
      pointerEvents: 'none',
      zIndex: 2147483647,
      transition: 'opacity 1s',
    })
    document.documentElement.appendChild(box)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => (box.style.opacity = '0')),
    )
    setTimeout(() => box.remove(), 1200)
  }
  const rect = (r) => ({
    x: Math.round(r.x),
    y: Math.round(r.y),
    w: Math.round(r.width),
    h: Math.round(r.height),
  })
  for (const type of ['pointerdown', 'keydown']) {
    addEventListener(type, () => window.__inputs.push(performance.now()), true)
  }
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) {
      const nearInput = window.__inputs.some(
        (t) => e.startTime - t >= 0 && e.startTime - t < 500,
      )
      window.__shifts.push({
        t: Math.round(e.startTime),
        value: e.value,
        phase: window.__phase,
        afterInput: e.hadRecentInput || nearInput,
        sources: e.sources.map((s) => ({
          node: selectorPath(s.node),
          interactive: !!(
            s.node?.nodeType === 1 ? s.node : s.node?.parentElement
          )?.closest(
            'a, button, input, select, textarea, [role=button], [role=tab]',
          ),
          from: rect(s.previousRect),
          to: rect(s.currentRect),
        })),
      })
      e.sources.forEach((s) => flash(s.currentRect))
    }
  }).observe({ type: 'layout-shift', buffered: true })
}

// Chrome's CLS: largest session window (gaps < 1s, window <= 5s), no recent input.
function cls(shifts) {
  let best = 0
  let cur = 0
  let start = -Infinity
  let last = -Infinity
  for (const s of shifts.filter((s) => !s.afterInput)) {
    if (s.t - last < 1000 && s.t - start < 5000) {
      cur += s.value
    } else {
      cur = s.value
      start = s.t
    }
    last = s.t
    best = Math.max(best, cur)
  }
  return best
}

const slugOf = (route) =>
  route === '/' ? 'home' : route.slice(1).replaceAll('/', '__')

async function measure(browser, route, widthName) {
  const name = `${slugOf(route)}-${widthName}`
  const videoDir = path.join(outDir, '.tmp', name)
  const context = await browser.newContext({
    ...widths[widthName],
    locale: 'fr-FR',
    reducedMotion: 'no-preference',
    recordVideo: { dir: videoDir, size: widths[widthName].viewport },
  })
  await context.addInitScript(observer)
  const page = await context.newPage()
  const cdp = await context.newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 562.5,
    downloadThroughput: ((1.6 * 1024 * 1024) / 8) * 0.9,
    uploadThroughput: ((750 * 1024) / 8) * 0.9,
  })
  if (widthName === 'mobile') {
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  }

  await page.goto(baseUrl + route, { waitUntil: 'load', timeout: 120_000 })
  await page
    .waitForLoadState('networkidle', { timeout: 60_000 })
    .catch(() => {})
  await page.waitForTimeout(3000)

  for (const flow of flows[route]?.[widthName] ?? []) {
    await page.evaluate((n) => (window.__phase = `flow:${n}`), flow.name)
    await flow(page)
  }

  const shifts = await page.evaluate(() => window.__shifts)
  const video = page.video()
  await context.close()
  const target = path.join(outDir, `${name}.webm`)
  await rename(await video.path(), target)
  await rm(videoDir, { recursive: true, force: true })

  const load = shifts.filter((s) => s.phase === 'load')
  const flowShifts = shifts.filter((s) => s.phase !== 'load')
  return {
    route,
    width: widthName,
    video: path.basename(target),
    cls: cls(load),
    count: load.length,
    interactive: shifts.filter((s) => s.sources.some((x) => x.interactive))
      .length,
    afterInput: shifts.filter((s) => s.afterInput).length,
    flowCount: flowShifts.length,
    shifts,
  }
}

async function main() {
  await rm(outDir, { recursive: true, force: true })
  await mkdir(outDir, { recursive: true })
  const jobs = routes
    .filter((r) => !filter || r.includes(filter))
    .flatMap((r) => Object.keys(widths).map((w) => [r, w]))
  const results = []
  // Two at a time: enough to finish in reasonable time without starving the
  // CPU throttle of the other context.
  const queue = [...jobs]
  await Promise.all(
    [0, 1].map(async () => {
      while (queue.length) {
        const [route, w] = queue.shift()
        // A fresh browser per page: one long-lived browser recording dozens of
        // videos crashes partway through the run.
        const browser = await chromium.launch({ channel: 'chrome' })
        try {
          const r = await measure(browser, route, w)
          results.push(r)
          console.log(`${r.cls.toFixed(4)}  ${r.count} shifts  ${route} ${w}`)
        } catch (err) {
          console.error(`FAILED ${route} ${w}: ${err.message}`)
        } finally {
          await browser.close().catch(() => {})
        }
      }
    }),
  )
  await rm(path.join(outDir, '.tmp'), { recursive: true, force: true })

  const order = (r) =>
    jobs.findIndex(([a, b]) => a === r.route && b === r.width)
  results.sort((a, b) => order(a) - order(b))
  await writeFile(
    path.join(outDir, 'shifts.json'),
    JSON.stringify(results, null, 2),
  )

  const lines = [
    `# Layout shift — ${label}`,
    '',
    `Slow 4G (562.5ms, 1.44 Mbps down), cache off, CPU ×4 on mobile. ${baseUrl}`,
    '',
    '| Page | Width | CLS on load | Load shifts | Moved interactive | After input | Flow shifts |',
    '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
    ...results.map(
      (r) =>
        `| \`${r.route}\` | ${r.width} | ${r.cls.toFixed(4)} | ${r.count} | ${r.interactive} | ${r.afterInput} | ${r.flowCount} |`,
    ),
    '',
  ]
  for (const r of results.filter((r) => r.shifts.length)) {
    lines.push(`## \`${r.route}\` ${r.width} — ${r.video}`, '')
    for (const s of r.shifts) {
      lines.push(
        `- **${s.t}ms** ${s.phase} score ${s.value.toFixed(4)}${s.afterInput ? ' (after input)' : ''}`,
      )
      for (const x of s.sources) {
        lines.push(
          `  - \`${x.node}\`${x.interactive ? ' **interactive**' : ''}: ${x.from.x},${x.from.y} ${x.from.w}×${x.from.h} → ${x.to.x},${x.to.y} ${x.to.w}×${x.to.h}`,
        )
      }
    }
    lines.push('')
  }
  await writeFile(path.join(outDir, 'report.md'), lines.join('\n'))
  console.log(`\nWrote ${path.join(outDir, 'report.md')}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
