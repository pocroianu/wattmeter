import test from 'node:test'
import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright-core'
import { existsSync } from 'node:fs'

for (const name of (process.env.BROWSERS || 'chrome').split(',')) {
  test(name + ' calculator under strict script policy', async () => {
    const browser = await (name === 'chrome' ? chromium : { firefox, webkit }[name]).launch(
      name === 'chrome' ? { channel: 'chrome' } : {},
    )
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 810 } })
      page.setDefaultTimeout(5000)
      const errors = []
      page.on('pageerror', (e) => errors.push(e.message))
      const url = 'https://localhost/wattmeter/'
      await page.route(url + '**', (route) => {
        const path =
          'dist/' + (new URL(route.request().url()).pathname.slice('/wattmeter/'.length) || 'index.html')
        if (!existsSync(path) || path.endsWith('.wasm')) return route.abort()
        return route.fulfill({
          path,
          headers: {
            'Content-Security-Policy':
              "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:",
          },
        })
      })
      await page.goto(url)
      const amount = async (expected) => assert.equal(await page.innerText('#amount'), expected)
      const type = async (id, value) => {
        await page.fill('#' + id, value)
        await page.press('#' + id, 'Enter')
      }
      await amount('89.70')
      assert.equal(await page.innerText('#annual'), '1,091.35')
      assert.equal(await page.locator('#chart .active').count(), 4)
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      await page.getByRole('radio', { name: 'Laptop', exact: true }).click()
      await amount('17.16')
      await page.getByRole('switch').press('Space')
      await amount('14.04')
      assert.match(await page.innerText('#saving'), /saves 3.12 RON/)
      await type('rate', '1,250')
      await amount('13.50')
      await page.getByRole('radio', { name: 'Office PC', exact: true }).click()
      await amount('33.00')
      await page.getByRole('slider', { name: 'Active hours per day slider' }).press('End')
      await amount('99.00')
      assert.equal(await page.locator('#chart .active').count(), 24)
      assert.match(await page.innerText('#saving'), /no idle cost/)
      await type('load', '2000')
      await type('rate', '10')
      await amount('14,400.00')
      assert.equal(await page.innerText('#annual'), '175,200.00')
      // The largest bill must fit beside the illustration, even while editing the last field.
      for (const width of [320, 390, 768, 900, 1280]) {
        await page.setViewportSize({ width, height: 810 })
        await page.locator('#rate').evaluate((input) => input.scrollIntoView({ block: 'center' }))
        const bill = await page.locator('.bill').boundingBox()
        const currency = await page.locator('#month small').boundingBox()
        const computer = await page.locator('.computer').boundingBox()
        assert.ok(currency.x + currency.width <= (computer?.x ?? bill.x + bill.width))
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        if (width <= 768) {
          const price = await page.locator('#rate').boundingBox()
          assert.ok(bill.y >= 0 && bill.y + bill.height <= price.y && price.y < 810)
        }
      }
      await type('hours', '0')
      await amount('0.00')
      await page.setViewportSize({ width: 1280, height: 900 })
      await page.click('#reset')
      await amount('89.70')
      assert.equal(await page.getAttribute('#off', 'aria-checked'), 'false')
      assert.equal(await page.inputValue('#rate'), '1.3')
      await page.click('[data-mode=dark]')
      await page.reload()
      assert.equal(await page.getAttribute('#root', 'data-theme'), 'dark')

      // The switch glides only after a pointer press, and never with reduced motion.
      const glide = async (act) => {
        await page.evaluate(() => {
          const thumb = document.querySelector('.pui-switch-thumb')
          const from = thumb.getBoundingClientRect().left
          const end = performance.now() + 350
          window.between = 0
          ;(function frame() {
            const moved = Math.abs(thumb.getBoundingClientRect().left - from)
            if (moved > 0.5 && moved < 17.5) window.between++
            if (performance.now() < end) requestAnimationFrame(frame)
          })()
        })
        await act()
        await page.waitForTimeout(400)
        return page.evaluate(() => window.between)
      }
      const toggle = page.getByRole('switch')
      for (const colorScheme of ['light', 'dark']) {
        await page.emulateMedia({ colorScheme, reducedMotion: 'no-preference' })
        assert.ok((await glide(() => toggle.click())) > 0)
        assert.equal(await glide(() => toggle.press('Space')), 0)
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
        assert.equal(await glide(() => toggle.click()), 0)
      }
      assert.deepEqual(errors, [])
    } finally {
      await browser.close()
    }
  })
}
