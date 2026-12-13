// Run after npm run build with Chrome installed. Uses an isolated browser profile.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const honours = require('../site/honours.json')
const url = process.argv[2] || pathToFileURL(path.resolve(__dirname, '../site/index.html')).href

async function check(browser, width, height, webgl = true) {
  const mobile = width < 600
  const page = await browser.newPage({
    viewport: { width, height }, hasTouch: mobile, isMobile: mobile,
    deviceScaleFactor: mobile ? 2 : 1, reducedMotion: webgl ? 'no-preference' : 'reduce'
  })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  if (!webgl) await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return type === 'webgl2' ? null : original.call(this, type, ...args)
    }
  })
  const checkWidth = async () => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
  const click = selector => mobile ? page.tap(selector) : page.click(selector)
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#welcome', { state: 'hidden' })
  await page.evaluate(() => document.fonts.ready)
  await checkWidth()
  if (mobile) {
    await click('#menu')
    await page.waitForSelector('nav.open')
    await page.keyboard.press('Escape')
    assert.equal(await page.getAttribute('#menu','aria-expanded'), 'false')
  }
  if (webgl) {
    await page.waitForSelector('#hero.portrait-ready')
    await click('#inspect')
    assert.equal(await page.getAttribute('#inspect','aria-pressed'), 'true')
    await click('#turn')
    await click('#inspect')
  } else {
    await page.waitForSelector('#hero .controls[hidden]', { state: 'attached' })
  }
  await click('.signature')
  await page.waitForSelector('dialog[open] article')
  await click('dialog .close')
  await click('#matches button')
  assert.match(await page.innerText('article'), /Official schedule/)
  await click('dialog .close')
  await click('#tour>button:nth-of-type(2)')
  if (webgl) {
    await page.waitForSelector('#view canvas')
    // The destination must win even if the camera is still in flight.
    await page.evaluate(() => {
      document.querySelector('#nextAward').click()
      document.querySelector('#inspectAward').click()
    })
    await page.waitForSelector('#exhibitPanel:visible')
    assert.equal(await page.innerText('#exhibitName'), honours[1].name)
    assert.equal(await page.textContent('#winYears'), honours[1].seasons)
    await click('#rotateAward')
    if (mobile) {
      await page.setViewportSize({width:height,height:width})
      await page.waitForFunction(() => {
        const canvas = document.querySelector('#view canvas').getBoundingClientRect()
        return canvas.right <= document.querySelector('#exhibitPanel').getBoundingClientRect().left + 1
      })
      await page.setViewportSize({width,height})
    }
    await click('#leaveAward')
    await click('#tour>button:first-of-type')
    await page.waitForSelector('#view.stadium-walk')
    await click('#views button:last-child')
    assert.equal(await page.isVisible('.walk-pad'), false)
  } else {
    await page.waitForSelector('#view.no-webgl')
    await page.selectOption('#awardChoice', '3')
    assert.equal(await page.textContent('#seasons'), honours[3].seasons)
    await click('#view button')
    await page.waitForSelector('dialog[open]')
    await click('dialog .close')
  }
  await click('[aria-label="Switch to list layout"]')
  await page.waitForSelector('.deck-list')
  await click('#filters button:nth-child(2)')
  await page.waitForSelector('.deck-list .player-tile')
  assert.equal(await page.innerText('.deck-list .player-tile:first-child p'), 'Forward')
  await checkWidth()
  await click('.deck-list .player-tile:first-child')
  await click('article button')
  await click('dialog .close')
  await click('#stories button:first-child')
  await click('article button:nth-of-type(2)')
  assert.match(await page.innerText('article p'), /Camp Nou/)
  await click('dialog .close')
  await click('#stories button:last-child')
  await click('dialog .close')
  for (const tab of ['kit','quiz','xi']) {
    await click('[data-activity="'+tab+'"]')
    await checkWidth()
  }
  assert.deepEqual(errors, [])
  await page.close()
  console.log('Passed', width, height, webgl ? 'WebGL' : 'fallback')
}

;(async () => {
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
  try {
    await check(browser, 320, 640, false)
    await check(browser, 390, 844)
    await check(browser, 1440, 900)
  } finally {
    await browser.close()
  }
})().catch(error => {console.error(error);process.exitCode=1})
