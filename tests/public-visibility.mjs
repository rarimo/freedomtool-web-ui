// Run after yarn build. Pass the public origin to check the actual edge responses.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import domino from '@mixmark-io/domino'

const base = process.argv[2]
const origin = 'https://freedomtool.org'
const image = origin + '/branding/og-image.png'
const org = { '@id': origin + '/#org' }
const title = 'Freedom Tool | Anonymous, Verifiable Voting with Zero-Knowledge Passport Proofs'
const description = 'Open-source anonymous voting for citizen-run polls. Voters prove eligibility with a passport using zero-knowledge proofs; results are publicly verifiable.'

async function get(path, type = 'text/html') {
  if (!base) return readFile(join('dist', path, path.endsWith('/') ? 'index.html' : ''))
  const r = await fetch(new URL(path, base), {headers: {Accept: type}, redirect: 'error'})
  assert.equal(r.status, 200, path)
  assert.ok((r.headers.get('content-type') || '').includes(type) ||
    (path === '/agents.md' && r.headers.get('content-type')?.startsWith('text/plain')) ||
    (type === 'application/xml' && r.headers.get('content-type')?.includes('text/xml')), path + ' ' + r.headers.get('content-type'))
  return Buffer.from(await r.arrayBuffer())
}
const xml = String(await get('/sitemap.xml', 'application/xml'))
const pages = new Map(Array.from(xml.matchAll(/<url>\s*<loc>(.*?)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>\s*<\/url>/gs),
  ([, url, date]) => [new URL(url).pathname, date]))
assert.equal(pages.size, (xml.match(/<url>/g) || []).length)
for (const p of ['/', '/whitepaper/', '/create/']) assert.ok(pages.has(p))
const articles = [...pages.keys()].filter(p => /^\/(guides|learning-hub)\/[^/]+\/$/.test(p))
assert.ok(articles.includes('/learning-hub/state-of-private-voting-2026/'))
const background = ['/research/', '/about/', '/press/']
for (const path of background) assert.ok(pages.has(path), path)
let blocks = 0
for (const path of pages.keys()) {
  const html = String(await get(path)), doc = domino.createDocument(html)
  for (const link of doc.querySelectorAll('a[href]')) {
    const url = new URL(link.getAttribute('href'), origin + path)
    assert.ok(url.origin !== origin || !/^\/faq(?:\/|$)/i.test(url.pathname), path)
  }
  assert.doesNotMatch(html, /"FAQPage"/i, path)
  const attr = (sel, name) => doc.querySelector(sel)?.getAttribute(name)
  assert.equal(attr('meta[property="og:image"]','content'), image, path)
  assert.equal(attr('meta[name="twitter:image"]','content'), image, path)
  const graphs = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'), n => JSON.parse(n.textContent))
  blocks += graphs.length
  if (path === '/') {
    assert.equal(doc.title, title)
    assert.equal(attr('meta[name="description"]','content'), description)
    assert.equal(graphs.length, 1)
    const [organization,website,app] = graphs[0]['@graph']
    assert.equal(organization['@id'],org['@id'])
    assert.deepEqual(website.publisher,org)
    assert.deepEqual(app.publisher,org)
    assert.equal(app.offers.price,'0')
    assert.match(app.license,/\/LICENSE$/)
    assert.deepEqual(app.sameAs,organization.sameAs)
  }
  if (articles.includes(path)) {
    const article = graphs.find(g => g['@type'] === 'BlogPosting')
    assert.ok(article, path)
    assert.match(article.datePublished, /^\d{4}-\d{2}-\d{2}$/)
    assert.equal(article.dateModified, pages.get(path))
    assert.ok(article.datePublished <= article.dateModified)
    assert.equal(article.author.name,'Freedom Tool')
    assert.deepEqual(article.publisher,org)
    assert.equal(article.image,image)
  }
  if (path === '/guides/compare-online-voting-tools/') assert.doesNotMatch(html,/editorial draft/i)
  if (path === '/create/') assert.ok(doc.querySelector('a[href$="/#/polls/new"]'))
  if (path === '/whitepaper/') {
    assert.ok(doc.querySelectorAll('main h2').length >= 5)
    assert.ok(doc.querySelector('main img[src="/images/whitepaper/1.png"]'))
  }
}
const index = String(await get('/llms.txt','text/plain'))
const agents = String(await get('/agents.md','text/markdown'))
assert.doesNotMatch(index + agents, /\/ask\b|\/#\/|\/faq\b/i)
for (const path of [...articles,...background,'/whitepaper/','/create/','/developers/','/developers/api/','/developers/mcp/','/developers/sandbox/','/agents.md','/openapi.json','/.well-known/ai-catalog.json','/llms-full.txt']) {
  assert.ok(index.includes('('+origin+path+')'), path)
}
const full = String(await get('/llms-full.txt','text/plain'))
const sources = [...full.matchAll(/^Source: (https:\/\/freedomtool\.org\/\S*)\nUpdated: (\d{4}-\d{2}-\d{2})$/gm)]
assert.deepEqual(sources.map(m=>new URL(m[1]).pathname).sort(), ['/',...articles,...background,'/developers/'].sort())
const expectedSections = []
for (const [, url, date] of sources) {
  const path = new URL(url).pathname
  assert.equal(date,pages.get(path))
  const md = String(await get(path+'index.md','text/markdown')).trimEnd()
  expectedSections.push(`Source: ${url}\nUpdated: ${date}\n\n${md}\n`)
}
assert.ok(full === expectedSections.join('\n---\n\n'), 'Full collection differs from the dated Markdown sources')
assert.ok((await get('/branding/og-image.png','image/png')).subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')))
const robots = String(await get('/robots.txt','text/plain'))
for (const bot of ['GPTBot','PerplexityBot']) assert.match(robots,new RegExp('User-agent: '+bot+'\\r?\\nAllow: /(?:\\r?\\n|$)','i'))
console.log(`Passed for ${base || 'dist'}: ${pages.size} sitemap pages, ${blocks} JSON-LD blocks, ${articles.length} articles, ${sources.length} complete Markdown sources, static landings, image, crawler rules and agent files.`)
