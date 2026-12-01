import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const base = 'http://127.0.0.1:7100'
const artifacts = fileURLToPath(new URL('../artifacts/', import.meta.url))
await fs.mkdir(artifacts, { recursive: true })
const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true, args: ['--enable-webgl', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'] })
const results = { consoleErrors: [], pageErrors: [], failedResponses: [], checks: [], performance: {} }
const attachLogging = (page) => {
  page.on('console', (message) => { if (message.type() === 'error') results.consoleErrors.push(message.text()) })
  page.on('pageerror', (error) => results.pageErrors.push(error.message))
  page.on('response', (response) => { if (response.status() >= 400) results.failedResponses.push(`${response.status()} ${response.url()}`) })
}
const screenshot = async (page, name, fullPage = true) => {
  if (fullPage) {
    await page.evaluate(async () => {
      for (const image of document.images) image.loading = 'eager'
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
        window.scrollTo({ top: y, behavior: 'instant' })
        await new Promise((resolve) => setTimeout(resolve, 150))
      }
      window.scrollTo({ top: 0, behavior: 'instant' })
    })
    await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0), null, { timeout: 20000 })
    await page.waitForTimeout(400)
  }
  await page.screenshot({ path: `${artifacts}${name}.jpg`, type: 'jpeg', quality: 82, fullPage })
}
const open = async (page, path) => {
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle', timeout: 60000 })
  await page.locator('h1').first().waitFor({ state: 'visible', timeout: 20000 })
}

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  attachLogging(page)
  await open(page, '/')
  await page.waitForFunction(() => document.querySelector('.viewer-status')?.textContent === 'Interactive 3D', null, { timeout: 90000 })
  await page.locator('.viewer-buttons button[aria-label="Zoom in"]').click()
  await page.locator('.viewer-buttons button[aria-label="Zoom out"]').click()
  await page.locator('.viewer-buttons button[aria-label="Reset 3D view"]').click()
  await page.locator('.viewer-buttons button[aria-label="Start automatic rotation"]').click()
  assert.equal(await page.locator('.viewer-buttons button[aria-label="Pause automatic rotation"]').getAttribute('aria-pressed'), 'true')
  await page.locator('.viewer-buttons button[aria-label="Pause automatic rotation"]').click()
  await page.locator('canvas').focus()
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('+')
  await page.locator('.viewer-buttons button[aria-label="Open fullscreen viewer"]').click()
  await page.waitForTimeout(300)
  assert.equal(await page.evaluate(() => Boolean(document.fullscreenElement)), true)
  await page.locator('.viewer-buttons button[aria-label="Exit fullscreen viewer"]').click()
  await page.locator('.viewer-buttons button[aria-label="Reset 3D view"]').click()
  results.checks.push('3D model loaded; zoom, reset, auto-rotate, keyboard and fullscreen controls operated')
  await page.waitForTimeout(600)
  await screenshot(page, 'home-desktop')
  await page.locator('.viewer-shell').screenshot({ path: `${artifacts}clutch-viewer.jpg`, type: 'jpeg', quality: 88 })
  results.performance.home = await page.evaluate(async () => {
    const resources = performance.getEntriesByType('resource')
    const frames = await new Promise((resolve) => {
      let count = 0
      const start = performance.now()
      const tick = () => {
        count += 1
        if (performance.now() - start >= 1200) resolve(Math.round(count * 1000 / (performance.now() - start)))
        else requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    return { requests: resources.length, transferBytes: resources.reduce((sum, item) => sum + (item.transferSize || 0), 0), approximateFps: frames }
  })
  await page.locator('.hero .button-primary').click()
  await page.waitForURL('**/contact?product=lifting-clutch')
  assert.equal(await page.locator('#quote-product').inputValue(), 'lifting-clutch')
  results.checks.push('Homepage quote CTA opens a pre-filled 5T clutch request')

  await open(page, '/products')
  assert.equal(await page.locator('.product-card').count(), 26)
  await screenshot(page, 'products-desktop')
  await page.locator('input[type="search"]').fill('38050')
  assert.equal(await page.locator('.product-card').count(), 1)
  assert.match(await page.locator('.product-card h2').textContent(), /Lifting Clutch/)
  await page.locator('input[type="search"]').fill('')
  await page.locator('.filter-chip', { hasText: 'Heavy lifting' }).click()
  await page.waitForFunction(() => document.querySelectorAll('.product-card').length === 7)
  assert.equal(await page.locator('.product-card').count(), 7)
  results.checks.push('All 26 products render; reference search and category filters work')

  const pages = [
    ['/products/lifting-clutch', 'product-detail-desktop'],
    ['/applications', 'applications-desktop'],
    ['/manufacturing', 'manufacturing-desktop'],
    ['/about', 'about-desktop'],
    ['/contact', 'contact-desktop'],
  ]
  for (const [path, name] of pages) {
    await open(page, path)
    await screenshot(page, name)
  }
  assert.equal(await page.locator('tbody tr').count(), 0)
  await open(page, '/products/lifting-clutch')
  assert.equal(await page.locator('tbody tr').count(), 5)
  results.checks.push('Product detail route renders the correct five-row clutch specification table')

  await open(page, '/contact')
  await page.locator('button[type="submit"]').click()
  assert.equal(await page.locator('.field-error').count(), 4)
  await page.locator('#quote-name').fill('Test Buyer')
  await page.locator('#quote-email').fill('buyer@example.com')
  await page.locator('#quote-company').fill('Example Precast Ltd.')
  await page.locator('#quote-country').fill('Germany')
  await page.locator('#quote-product').selectOption('lifting-clutch')
  await page.locator('#quote-quantity').fill('100 pieces')
  await page.locator('#quote-message').fill('Please quote reference 38050 and confirm delivery to Hamburg.')
  await page.locator('button[type="submit"]').click()
  await page.locator('.form-status').waitFor({ state: 'visible' })
  const mailto = await page.locator('a:has-text("Open Email to Send")').getAttribute('href')
  assert.match(mailto, /^mailto:abbi@red-dragon.com/)
  assert.match(decodeURIComponent(mailto), /38050/)
  results.checks.push('Quote form validates required fields and prepares the correct sales email')
  await context.close()

  const mobileContext = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
  const mobile = await mobileContext.newPage()
  attachLogging(mobile)
  await open(mobile, '/')
  await mobile.waitForFunction(() => document.querySelector('.viewer-status')?.textContent === 'Interactive 3D', null, { timeout: 90000 })
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true)
  await screenshot(mobile, 'home-mobile', false)
  await mobile.locator('img[src="/images/manufacturing/robotic-welding.jpg"]').scrollIntoViewIfNeeded()
  await mobile.waitForTimeout(400)
  await mobile.screenshot({ path: `${artifacts}home-mobile-lower.jpg`, type: 'jpeg', quality: 82 })
  await mobile.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await mobile.locator('.menu-button').click()
  await mobile.locator('#mobile-navigation').waitFor({ state: 'visible' })
  await mobile.locator('#mobile-navigation a', { hasText: 'Products' }).click()
  await mobile.waitForURL('**/products')
  await mobile.waitForFunction(() => document.querySelectorAll('.product-card').length === 26)
  assert.equal(await mobile.locator('.product-card').count(), 26)
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true)
  await screenshot(mobile, 'products-mobile', false)
  await mobile.locator('.product-card').nth(12).scrollIntoViewIfNeeded()
  await mobile.waitForTimeout(400)
  await mobile.screenshot({ path: `${artifacts}products-mobile-lower.jpg`, type: 'jpeg', quality: 82 })
  for (const path of ['/applications', '/manufacturing', '/about', '/contact', '/products/lifting-clutch']) {
    await open(mobile, path)
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `Horizontal overflow at ${path}`)
  }
  results.checks.push('Mobile navigation, all routes, 3D viewer and 375px layouts pass horizontal-overflow checks')
  await mobileContext.close()

  assert.deepEqual(results.consoleErrors, [], 'Browser console errors detected')
  assert.deepEqual(results.pageErrors, [], 'Uncaught page errors detected')
  assert.deepEqual(results.failedResponses, [], 'Failed HTTP responses detected')
  results.status = 'passed'
} catch (error) {
  results.status = 'failed'
  results.failure = error.stack || String(error)
  console.error(error)
} finally {
  await fs.writeFile(`${artifacts}verification.json`, JSON.stringify(results, null, 2))
  await browser.close()
}

console.log(JSON.stringify(results, null, 2))
if (results.status !== 'passed') process.exit(1)
