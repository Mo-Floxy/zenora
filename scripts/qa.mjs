/**
 * Lightweight local QA for Phases 1-3.
 * Serves the production build, then checks rendering, console errors, the
 * search flow, destination/stay filters, detail routes and the mobile menu
 * with a headless Chrome instance.
 *
 * Usage: npm run qa
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const root = path.resolve('client/dist')
const temp = 'C:\\Users\\HP\\AppData\\Local\\Temp\\opencode'
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const port = 4173

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
}

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  let file = path.join(root, pathname)
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = path.join(root, 'index.html')
  }
  fs.readFile(file, (error, data) => {
    if (error) {
      res.writeHead(500)
      res.end('read error')
      return
    }
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' })
    res.end(data)
  })
})

const results = { consoleErrors: [], checks: {} }

try {
  await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve))
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu'],
  })

  const watch = (page) => {
    page.on('console', (message) => {
      if (message.type() === 'error') results.consoleErrors.push(message.text())
    })
    page.on('pageerror', (error) => results.consoleErrors.push(`pageerror: ${error.message}`))
  }

  const setReactValue = async (page, selector, value) => {
    await page.$eval(
      selector,
      (element, next) => {
        const descriptor = Object.getOwnPropertyDescriptor(
          element instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype,
          'value',
        )
        descriptor.set.call(element, next)
        element.dispatchEvent(new Event('input', { bubbles: true }))
        element.dispatchEvent(new Event('change', { bubbles: true }))
      },
      value,
    )
  }

  // Desktop
  const page = await browser.newPage()
  watch(page)
  await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 1 })
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.waitForSelector('.destination-card', { timeout: 30000 })
  results.checks.title = await page.title()
  results.checks.heroHeadline = await page.$eval('h1', (el) => el.innerText.replace(/\n/g, ' '))
  results.checks.heroImageLoaded = await page.$eval(
    '.hero__background img',
    (img) => img.complete && img.naturalWidth > 0,
  )
  results.checks.heroImageSrc = await page.$eval(
    '.hero__background img',
    (img) => new URL(img.src).pathname,
  )
  results.checks.heroAccentVisible = await page.$eval('.hero h1 em', (el) => {
    const style = getComputedStyle(el)
    return style.webkitBackgroundClip === 'text' && style.color === 'rgba(0, 0, 0, 0)'
  })
  results.checks.destinationCards = await page.$$eval('.destination-card', (els) => els.length)
  results.checks.experienceCards = await page.$$eval('.experience-card', (els) => els.length)
  results.checks.storyCards = await page.$$eval('.story-card', (els) => els.length)
  results.checks.navLinks = await page.$$eval('.desktop-nav .nav-link', (els) => els.length)
  results.checks.horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  )
  await page.screenshot({ path: path.join(temp, 'zenora-desktop.png') })

  // Search flow
  await setReactValue(page, '#search-destination', 'Paris')
  await setReactValue(page, '#search-checkin', '2026-12-10')
  await setReactValue(page, '#search-checkout', '2026-12-15')
  await page.select('#search-travellers', '3')
  await page.select('#search-rooms', '2')
  await page.click('.search-submit')
  await page.waitForFunction(() => window.location.pathname === '/explore', { timeout: 15000 })
  await page.waitForSelector('.explorer-results .destination-card', { timeout: 15000 })
  results.checks.searchUrl = page.url().replace(`http://127.0.0.1:${port}`, '')
  results.checks.searchChips = await page.$$eval('.explorer-criteria__chip', (els) =>
    els.map((el) => el.innerText.replace(/\n/g, ': ')),
  )
  results.checks.searchResults = await page.$$eval('.explorer-results .destination-card h3', (els) =>
    els.map((el) => el.innerText),
  )
  results.checks.explorerHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  )
  await page.screenshot({ path: path.join(temp, 'zenora-explorer.png') })

  // Explorer filters and destination detail
  await page.goto(`http://127.0.0.1:${port}/destinations`, {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  })
  await page.waitForSelector('.explorer-results .destination-card', { timeout: 30000 })
  results.checks.explorerInitialResults = await page.$$eval(
    '.explorer-results .destination-card',
    (els) => els.length,
  )
  await page.select('.explorer-filter--category', 'Beach Escapes')
  await page.waitForFunction(
    () => document.querySelectorAll('.explorer-results .destination-card').length === 1,
    { timeout: 10000 },
  )
  results.checks.explorerCategoryResults = await page.$$eval(
    '.explorer-results .destination-card h3',
    (els) => els.map((el) => el.innerText),
  )
  await page.$eval('.explorer-results .destination-card', (el) => el.click())
  await page.waitForFunction(() => window.location.pathname === '/destinations/maldives', {
    timeout: 15000,
  })
  await page.waitForSelector('.destination-detail__title', { timeout: 15000 })
  results.checks.detailTitle = await page.$eval(
    '.destination-detail__title',
    (el) => el.innerText,
  )
  results.checks.detailHighlights = await page.$$eval('.highlight-list li', (els) => els.length)
  results.checks.detailGalleryImages = await page.$$eval(
    '.destination-gallery img',
    (els) => els.length,
  )
  results.checks.detailHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  )
  await page.screenshot({ path: path.join(temp, 'zenora-detail.png') })

  // Stay collection and hotel detail
  await page.goto(`http://127.0.0.1:${port}/hotels`, {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  })
  await page.waitForSelector('.explorer-results .hotel-card', { timeout: 30000 })
  results.checks.hotelInitialResults = await page.$$eval(
    '.explorer-results .hotel-card',
    (els) => els.length,
  )
  await page.select('.hotel-filter--destination', 'Maldives')
  await page.waitForFunction(
    () => document.querySelectorAll('.explorer-results .hotel-card').length === 1,
    { timeout: 10000 },
  )
  results.checks.hotelDestinationResults = await page.$$eval(
    '.explorer-results .hotel-card h3',
    (els) => els.map((el) => el.innerText),
  )
  await page.$eval('.explorer-results .hotel-card', (el) => el.click())
  await page.waitForFunction(() => window.location.pathname === '/hotels/soneva-jani', {
    timeout: 15000,
  })
  await page.waitForSelector('.hotel-detail__title', { timeout: 15000 })
  results.checks.hotelDetailTitle = await page.$eval(
    '.hotel-detail__title',
    (el) => el.innerText,
  )
  results.checks.hotelRooms = await page.$$eval('.room-card', (els) => els.length)
  results.checks.hotelAmenities = await page.$$eval('.amenity-card', (els) => els.length)
  results.checks.hotelGalleryImages = await page.$$eval('.hotel-gallery img', (els) => els.length)
  results.checks.hotelHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  )
  await page.screenshot({ path: path.join(temp, 'zenora-hotel-detail.png') })

  // Mobile menu
  const mobile = await browser.newPage()
  watch(mobile)
  await mobile.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 })
  await mobile.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await mobile.waitForSelector('.destination-card', { timeout: 30000 })
  results.checks.mobileHorizontalOverflow = await mobile.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  )
  await mobile.screenshot({ path: path.join(temp, 'zenora-mobile.png') })
  await mobile.click('.menu-toggle')
  await mobile.waitForSelector('#zenora-mobile-menu', { timeout: 10000 })
  results.checks.mobileMenuVisible = true
  await mobile.click('#zenora-mobile-menu a[href="/destinations"]')
  await mobile.waitForFunction(() => window.location.pathname === '/destinations', { timeout: 15000 })
  await mobile.waitForSelector('.explorer-results .destination-card', { timeout: 15000 })
  results.checks.mobileNavigatedTo = new URL(mobile.url()).pathname
  results.checks.mobileExplorerResults = await mobile.$$eval(
    '.explorer-results .destination-card',
    (els) => els.length,
  )

  await mobile.goto(`http://127.0.0.1:${port}/hotels`, {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  })
  await mobile.waitForSelector('.explorer-results .hotel-card', { timeout: 30000 })
  results.checks.mobileHotelResults = await mobile.$$eval(
    '.explorer-results .hotel-card',
    (els) => els.length,
  )
  results.checks.mobileHotelOverflow = await mobile.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  )

  await browser.close()
} catch (error) {
  results.fatal = error.message
} finally {
  server.close()
}

console.log(JSON.stringify(results, null, 2))
