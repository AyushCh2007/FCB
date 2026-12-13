const test = require('node:test')
const assert = require('node:assert/strict')

function setup(t, upstream) {
  delete require.cache[require.resolve('../site/api/feed')]
  const handler = require('../site/api/feed')
  t.mock.method(global, 'fetch', upstream)
  return async (method = 'GET', url = '/api/feed', headers = {}) => {
    const response = {
      headers: {},
      setHeader(key, value) { this.headers[key] = value },
      end(body) { this.body = body }
    }
    await handler({ method, url, headers }, response)
    return response
  }
}

const base = 'https://www.fcbarcelona.com/en/football/first-team/'
const roster = Array.from({ length: 11 }, (_, i) => `
  <a href="${base}players/${i}/test">
    <picture data-img-src="/photo-resources/${i}.jpg"></picture>
    <span class="js-team-list-player-last-name">Player ${i}</span>
  </a>`).join('')
const fixture = `<li class="fixture-result-list__fixture">
  <a href="/en/matches/1/test" data-fixture-date="1797096600000">
  <div class="fixture-info__name--home">Home</div>
  <div class="fixture-info__name--away">Away</div></a></li>`
const html = body => new Response(body, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })

test('rejects methods, query parameters and bodies before fetching', async t => {
  const request = setup(t, () => { throw Error('Unexpected upstream request') })
  for (const method of ['POST','PUT','PATCH','DELETE','OPTIONS']) {
    const res = await request(method)
    assert.equal(res.statusCode,405)
    assert.equal(res.headers.Allow,'GET, HEAD')
  }
  assert.equal((await request('GET','/api/feed?extra=1')).statusCode,400)
  assert.equal((await request('GET','/api/feed',{'content-length':'1'})).statusCode,400)
  assert.equal(fetch.mock.callCount(),0)
})

test('fetches only the two club pages, shares refreshes, deduplicates and caches', async t => {
  const request = setup(t, async (url, options) => {
    assert.equal(options.redirect,'error')
    assert.ok(options.signal instanceof AbortSignal)
    assert.deepEqual(options.headers,{Accept:'text/html'})
    if (url === base+'players') return html(roster)
    assert.equal(url,base+'schedule')
    return html(fixture.repeat(2))
  })
  const [a,b] = await Promise.all([request(),request()])
  assert.equal(a.statusCode,200)
  assert.equal(a.body,b.body)
  assert.equal(a.headers['X-Content-Type-Options'],'nosniff')
  assert.match(a.headers['Cache-Control'],/s-maxage=/)
  const data = JSON.parse(a.body)
  assert.equal(data.squad.length,11)
  assert.equal(data.games.length,1)
  assert.equal(data.games[0].time,0)
  const head = await request('HEAD')
  assert.equal(head.statusCode,200)
  assert.equal(head.body,undefined)
  assert.equal(fetch.mock.callCount(),2)
})

for (const [name, source] of Object.entries({
  'non-HTML response': () => new Response('{}'),
  'incomplete content': () => html('<html>'),
  'oversized stream': () => html('x'.repeat(2097153)),
  'upstream failure': () => { throw Error('Private upstream details') },
  'off-site photos': url => html(url.endsWith('players') ? roster.replaceAll('/photo-resources/', 'https://example.org/photo-resources/') : fixture),
  'invalid fixture links': url => html(url.endsWith('players') ? roster : fixture.replace('/en/matches/1/test','/en/matches/../../other'))
})) {
  test('fails closed and backs off on '+name, async t => {
    const request=setup(t,source)
    const res=await request()
    assert.equal(res.statusCode,503)
    assert.deepEqual(JSON.parse(res.body),{error:'Feed unavailable'})
    assert.equal(res.headers['Cache-Control'],'no-store')
    assert.equal(res.headers['Retry-After'],'30')
    await request()
    assert.equal(fetch.mock.callCount(),2)
  })
}
