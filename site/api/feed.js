const ORIGIN = 'https://www.fcbarcelona.com'
const TEAM = ORIGIN + '/en/football/first-team/'
const TTL = 15 * 60 * 1000
const RETRY_DELAY = 30 * 1000
const MAX_BYTES = 2 * 1024 * 1024

function capture(text, pattern) {
  return (text.match(pattern)?.[1] || '').trim().replace(/&amp;/g, '&')
}

function field(html, className) {
  return capture(html, new RegExp('class="[^"]*' + className + '[^"]*"[^>]*>([^<]*)')).slice(0, 180)
}

function clubLink(value, prefix) {
  if (!value || value.length > 1800) return ''
  try {
    const url = new URL(value, ORIGIN)
    if (url.origin !== ORIGIN || url.username || url.password || !url.pathname.startsWith(prefix)) return ''
    return url.origin + url.pathname
  } catch { return '' }
}

function parse(players, schedule) {
  const squad = players.split('<a href="' + TEAM + 'players/').slice(1, 101).flatMap(block => {
    const card = block.split('</a>', 1)[0]
    const url = clubLink(TEAM + 'players/' + card.split('"', 1)[0], '/en/football/first-team/players/')
    const photo = clubLink(capture(card, /data-img-src="([^"]+)"/), '/photo-resources/')
    const name = ['first', 'last'].map(part => field(card, 'js-team-list-player-' + part + '-name')).filter(Boolean).join(' ')
    return name && photo && url ? [{ url, photo, name, num: field(card, 'team-person__number'), role: field(card, 'position-meta') }] : []
  })
  const games = new Map()
  for (const block of schedule.split('<li class="fixture-result-list__fixture"').slice(1, 301)) {
    const url = clubLink(capture(block, /href="(\/en\/matches\/[^"]+)"/), '/en/matches/')
    const date = Number(capture(block, /data-fixture-date="(\d{1,13})"/))
    const home = field(block, 'fixture-info__name--home'), away = field(block, 'fixture-info__name--away')
    if (!url || !home || !away || !date || games.has(url)) continue
    const fallback = url.includes('copa-del-rey') ? 'Copa del Rey' : url.includes('champions-league') ? 'Champions League' : 'First team'
    games.set(url, { url, date, home, away, league: field(block, 'fixture-result-list__name') || fallback,
      venue: field(block, 'stage-location'), time: Number(capture(block, /data-kickoff="(\d{1,13})"/)) })
  }
  if (squad.length < 11 || !games.size) throw Error('Incomplete feed')
  return { squad, games: [...games.values()].sort((a,b) => a.date-b.date), updated: new Date().toISOString() }
}

async function readPage(path, signal) {
  const response = await fetch(TEAM + path, { signal, redirect: 'error', headers: { Accept: 'text/html' } })
  if (!response.ok || !/^text\/html\b/i.test(response.headers.get('content-type') || '') ||
      Number(response.headers.get('content-length')) > MAX_BYTES) throw Error('Invalid upstream response')
  const chunks = []
  let bytes = 0
  for await (const chunk of response.body) {
    bytes += chunk.length
    if (bytes > MAX_BYTES) throw Error('Upstream response too large')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}

let cached, expires = 0, retryAfter = 0, pending
async function refresh() {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)
  try {
    const pages = await Promise.all(['players', 'schedule'].map(path => readPage(path, controller.signal)))
    cached = JSON.stringify(parse(...pages))
    expires = Date.now() + TTL
    return cached
  } catch (error) {
    retryAfter = Date.now() + RETRY_DELAY
    throw error
  } finally {
    clearTimeout(timeout)
    controller.abort()
  }
}

module.exports = async function feed(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader('Cache-Control', 'no-store')
  const reply = (status, body) => {
    res.statusCode = status
    res.end(req.method === 'HEAD' ? undefined : body)
  }
  if (!['GET','HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD')
    return reply(405, '{"error":"Method not allowed"}')
  }
  if ((req.url || '').includes('?') || Number(req.headers?.['content-length']) > 0 || req.headers?.['transfer-encoding']) {
    return reply(400, '{"error":"This endpoint takes no parameters or body"}')
  }
  try {
    if (Date.now() >= expires) {
      if (Date.now() < retryAfter) throw Error('Retry later')
      pending ??= refresh().finally(() => { pending = undefined })
      await pending
    }
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=' + Math.max(1, Math.ceil((expires-Date.now())/1000)) + ', stale-while-revalidate=60')
    reply(200, cached)
  } catch {
    res.setHeader('Retry-After', '30')
    reply(503, '{"error":"Feed unavailable"}')
  }
}
module.exports.parse = parse
