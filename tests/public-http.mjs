// Run against the production NGINX image or the public domain after release.
import assert from 'node:assert/strict'
const base = process.argv[2] || 'http://127.0.0.1:8080'
async function get(path, accept = '*/*') {
  const res = await fetch(base + path, {headers: {Accept: accept}})
  return {status: res.status, type: res.headers.get('content-type') || '', headers: res.headers, body: await res.text()}
}
const sitemap = await get('/sitemap.xml')
assert.equal(sitemap.status, 200)
const pages = Array.from(sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g), m => new URL(m[1]).pathname)
assert.ok(pages.length > 1)
for (const path of pages) {
  for (const [accept, type] of [['text/markdown','text/markdown'], ['text/html','text/html'], ['text/markdown;q=0,*/*','text/html']]) {
    const r = await get(path, accept)
    assert.equal(r.status, 200, path)
    assert.ok(r.type.startsWith(type), path + ' ' + r.type)
    assert.match(r.headers.get('vary') || '', /\baccept\b/i, path)
    if (type === 'text/markdown') assert.match(r.body, /^# /m, path)
    else assert.match(r.body, /<!doctype html>/i, path)
    if (path === '/') for (const rel of ['api-catalog','service-doc','service-desc','describedby'])
      assert.ok(r.headers.get('link')?.includes('rel="' + rel + '"'), rel)
  }
}
assert.equal((await get('/guides/no-such-public-guide/', 'text/markdown')).status, 404)
const robots = await get('/robots.txt')
assert.equal(robots.status, 200)
assert.match(robots.type, /^text\/plain/)
for (const bot of ['*','GPTBot','OAI-SearchBot','ChatGPT-User','Claude-SearchBot','Claude-User','ClaudeBot','PerplexityBot','Google-Extended'])
  assert.ok(robots.body.includes('User-agent: ' + bot + '\n'), bot)
assert.ok(robots.body.includes('Content-Signal: ai-train=yes, search=yes, ai-input=yes'))
assert.ok(robots.body.includes('https://freedomtool.org/sitemap.xml'))
const card = await get('/.well-known/mcp/server-card.json', 'text/markdown')
assert.equal(card.status, 200)
assert.match(card.type, /json/)
assert.equal(JSON.parse(card.body).remotes[0].url, 'https://freedomtool.org/mcp')
assert.ok(JSON.parse((await get('/.well-known/api-catalog', 'text/markdown')).body).linkset.length)
const scripts = [...(await get('/')).body.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/gi)]
assert.ok(scripts.some(([, src]) => new URL(src, base + '/').href === base + '/webmcp.js'))
console.log('Passed HTTP checks for ' + pages.length + ' public pages and discovery resources.')
