// Run after npm run build with Chrome installed. Uses an isolated browser profile.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const honours = require('../site/honours.json')
const url = process.argv[2] || pathToFileURL(path.resolve(__dirname, '../site/index.html')).href

async function checkTouch(page) {
  const session = await page.context().newCDPSession(page)
  const touch = (type, x, y) => session.send('Input.dispatchTouchEvent', {
    type, touchPoints: type === 'touchEnd' ? [] : [{x, y}]
  })
  const swipeUp = async (x, y) => {
    const initial = await page.evaluate(() => scrollY)
    await touch('touchStart', x, y)
    for (let step = 1; step <= 6; step++) await touch('touchMove', x, y - step * 16)
    await page.waitForFunction(start => scrollY > start + 20, initial, {timeout:5000})
    await touch('touchEnd')
  }
  const hero = await page.locator('#emblem').boundingBox()
  const beam = page.locator('#hero-light')
  const initial = await beam.evaluate(el => el.style.translate)
  await page.waitForFunction(value => document.querySelector('#hero-light').style.translate !== value, initial)
  await swipeUp(100, hero.y + hero.height * .8)

  const card = page.locator('.reveal-card').first()
  await card.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}))
  const box = await card.boundingBox()
  const y = box.y + box.height / 2
  await touch('touchStart', box.x + 18, y)
  await page.waitForSelector('.reveal-card[data-touch-glow]')
  await touch('touchMove', box.x + box.width - 15, y)
  await page.waitForFunction(() => {
    const target = document.querySelector('.reveal-card[data-touch-glow]')
    return target?.style.getPropertyValue('--edge-center').startsWith('100% ') &&
      getComputedStyle(target.querySelector('.card-light'),'::after').opacity === '1'
  }, null, {timeout:5000})
  const next = page.locator('.reveal-card').nth(1)
  const other = await next.boundingBox()
  await touch('touchMove', (box.x + box.width + other.x) / 2, y)
  await checkGap(page, '.reveal-grid')
  await touch('touchMove', other.x + 30, y)
  await page.waitForFunction(() => {
    const [first, second] = document.querySelectorAll('.reveal-card')
    const edge = el => getComputedStyle(el.querySelector('.card-light'),'::after')
    return edge(first).transitionDuration === '0.18s' && edge(first).opacity === '0' &&
      edge(second).opacity === '1'
  }, null, {timeout:900})
  // Move back and lift immediately, before the next animation frame.
  await touch('touchMove', box.x + 40, y)
  await touch('touchEnd')
  await page.waitForTimeout(800)
  assert.equal(await next.evaluate(el =>
    getComputedStyle(el.querySelector('.card-light'),'::after').opacity), '0')
  assert.equal(await card.evaluate(el =>
    getComputedStyle(el.querySelector('.card-light'),'::after').opacity), '1')
  await page.waitForSelector('[data-touch-glow]', {state:'detached'})
  await page.waitForFunction(() => {
    const opacity = Number(getComputedStyle(document.querySelector('.reveal-card .card-light'),'::after').opacity)
    return opacity > 0 && opacity < 1
  }, null, {timeout:2000})
  await page.waitForFunction(() =>
    getComputedStyle(document.querySelector('.reveal-card .card-light'),'::after').opacity === '0',
    null, {timeout:2000})
  await swipeUp(box.x + 50, y)
  assert.equal(await page.isVisible('dialog[open]'), false)
  await session.detach()
  await page.evaluate(() => scrollTo({top:0,behavior:'instant'}))
}

async function checkGap(page, selector) {
  await page.waitForFunction(selector => {
    const group = document.querySelector(selector)
    const edges = [...group.querySelectorAll('[data-glow-gap]')]
    return getComputedStyle(group, '::before').opacity === '1' &&
      edges.length === 2 && edges.every(el =>
        Number(getComputedStyle(el.querySelector('.card-light') || el, '::after').opacity) > .5)
  }, selector, {timeout:2000})
}

async function checkFastSweep(page, mobile) {
  const group = page.locator('.fan-choices')
  await group.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}))
  const points = await group.locator('button').evaluateAll(cards => cards.map(card => {
    const rect = card.getBoundingClientRect()
    return {x:rect.left + rect.width / 2, y:rect.top + rect.height / 2}
  }))
  const session = mobile ? await page.context().newCDPSession(page) : null
  for (const [step,index] of [0,1,2,1,0,1,2].entries()) {
    const point = points[index]
    if (session) {
      await session.send('Input.dispatchTouchEvent', {
        type: step === 0 ? 'touchStart' : 'touchMove',
        touchPoints:[point]
      })
    } else await page.mouse.move(point.x,point.y)
  }
  await page.waitForFunction(() => {
    const group = document.querySelector('.fan-choices')
    const last = group.lastElementChild.getBoundingClientRect()
    const light = new DOMMatrix(getComputedStyle(group,'::before').transform)
    const x = group.getBoundingClientRect().left + light.m41
    return Math.abs(x - last.left - last.width / 2) < 2 && light.a < 1.02 &&
      getComputedStyle(group.lastElementChild,'::after').opacity === '1'
  }, null, {timeout:1500})
  if (session) {
    await session.send('Input.dispatchTouchEvent', {type:'touchEnd',touchPoints:[]})
    await session.detach()
  }
}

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
  await page.waitForSelector('#hero-light .scene-spotlight')
  await checkWidth()
  if (mobile) {
    await click('#menu')
    await page.waitForSelector('nav.open')
    await page.keyboard.press('Escape')
    assert.equal(await page.getAttribute('#menu','aria-expanded'), 'false')
  }
  if (webgl) {
    await page.waitForSelector('#hero.portrait-ready')
    if (mobile) await checkTouch(page)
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
  if (!mobile) {
    for (const selector of ['.deck-list .player-tile', '#stories button', '.fan-choices button', '#matches']) {
      const card = page.locator(selector).first()
      await card.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}))
      await card.hover({position:{x:24,y:28}})
      await page.waitForFunction(selector => {
        const card = document.querySelector(selector)
        const layer = card.querySelector('.card-light') || card
        const edge = getComputedStyle(layer,'::after')
        return card.style.getPropertyValue('--edge-center') &&
          edge.backgroundImage.includes('radial-gradient') && edge.opacity === '1'
      }, selector)
      const backgroundGlow = await card.evaluate(element => {
        const layer = element.querySelector('.card-light') || element
        return getComputedStyle(layer, '::before').maskImage === 'none'
      })
      assert.equal(backgroundGlow, selector === '.fan-choices button' || selector === '#matches')
      const box = await card.boundingBox()
      await card.hover({position:{x:box.width - 8,y:box.height / 2}})
      await page.waitForFunction(selector =>
        document.querySelector(selector).style.getPropertyValue('--edge-center').startsWith('100% '), selector)
      if (selector === '#stories button') {
        const opacity = () => card.evaluate(el => Number(getComputedStyle(el,'::after').opacity))
        const next = page.locator(selector).nth(1)
        const other = await next.boundingBox()
        const current = await card.boundingBox()
        await page.mouse.move((current.x + current.width + other.x) / 2, current.y + current.height / 2)
        await checkGap(page, '#stories')
        await next.hover()
        await page.waitForFunction(() =>
          getComputedStyle(document.querySelector('#stories button'),'::after').opacity === '0',
          null, {timeout:800})
        await page.waitForFunction(() =>
          getComputedStyle(document.querySelector('#stories button:nth-child(2)'),'::after').opacity === '1')
        // Moving through empty space must not leave a delayed glow behind.
        await page.mouse.move(1,1)
        await page.waitForTimeout(150)
        assert.equal(await next.getAttribute('data-glow-hold'), '')
        await card.hover()
        await page.waitForFunction(() =>
          getComputedStyle(document.querySelector('#stories button:nth-child(2)'),'::after').opacity === '0',
          null, {timeout:800})
        await page.waitForFunction(() =>
          getComputedStyle(document.querySelector('#stories button'),'::after').opacity === '1')
        await page.mouse.move(1,1)
        await page.waitForTimeout(700)
        assert.equal(await opacity(), 1)
        await card.hover()
        await page.waitForTimeout(500)
        assert.equal(await opacity(), 1)
        await page.mouse.move(1,1)
        await page.waitForFunction(() => {
          const edge = getComputedStyle(document.querySelector('#stories button'),'::after')
          return Number(edge.opacity) < 1 && Number(edge.opacity) > 0
        }, null, {timeout:2500})
        await page.waitForFunction(() =>
          getComputedStyle(document.querySelector('#stories button'),'::after').opacity === '0',
          null, {timeout:1500})
      }
    }
  }
  await click('#stories button:first-child')
  await click('article button:nth-of-type(2)')
  assert.match(await page.innerText('article p'), /Camp Nou/)
  assert.equal(await page.innerText('.story-tabs [aria-selected=true]'), '1957')
  await page.focus('#story-tab-1')
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.innerText('#story-panel h4'), '1992')
  assert.equal(await page.innerText('.story-tabs :focus'), '1992')
  await click('dialog .close')
  await click('#stories button:last-child')
  assert.equal(await page.innerText('.story-tabs [aria-selected=true]'), 'Messi')
  await click('#story-tab-3')
  assert.equal(await page.innerText('#story-panel h4'), 'Ronaldinho')
  assert.match(await page.innerText('#story-panel p'), /2005/)
  await checkWidth()
  await click('dialog .close')
  if (webgl) await checkFastSweep(page, mobile)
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
