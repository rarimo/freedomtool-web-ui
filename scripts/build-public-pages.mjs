// Derive the agent representation from the same published HTML as the browser.
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import domino from '@mixmark-io/domino'
import { compiler } from 'markdown-to-jsx'
import { renderToStaticMarkup } from 'react-dom/server'
import { loadEnv } from 'vite'
import Turndown from 'turndown'
import { gfm } from 'turndown-plugin-gfm'

const toMarkdown = new Turndown({headingStyle: 'atx', codeBlockStyle: 'fenced'}).use(gfm)
const origin = 'https://freedomtool.org'
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const entries = Array.from(sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>\s*<\/url>/g),
  ([, canonical, updated]) => ({ canonical, updated }))
if (entries.length !== (sitemap.match(/<url>/g) || []).length) throw Error('Every URL needs a lastmod date')

// Publish the original paper from the same Markdown file as the legacy hash route.
const paper = (await readFile('src/locales/resources/whitepaper_en.md', 'utf8'))
  .replace(/^# Freedom tool\r?\n/, '').replaceAll('src="images/whitepaper/', 'src="/images/whitepaper/')
const paperHTML = renderToStaticMarkup(compiler(paper))
const template = await readFile('public/whitepaper/index.html', 'utf8')
await writeFile('dist/whitepaper/index.html', template.replace('<!-- whitepaper-body -->', () => paperHTML))

// Split deployments may host the interactive poll app on a different origin.
const pollHost = (process.env.VITE_POLL_APP_URL || loadEnv('production', process.cwd()).VITE_POLL_APP_URL || '').trim()
if (pollHost) {
  const create = domino.createDocument(await readFile('public/create/index.html', 'utf8'))
  const target = new URL(pollHost)
  if (!['http:', 'https:'].includes(target.protocol)) throw Error('Invalid poll app URL')
  create.querySelector('a[href="/#/polls/new"]').setAttribute('href', target.href.replace(/\/$/, '') + '/#/polls/new')
  await writeFile('dist/create/index.html', create.serialize())
}

const collection = []
for (const { canonical, updated } of entries) {
  const page = new URL(canonical)
  if (page.origin !== origin) throw Error('Unexpected origin in sitemap: ' + canonical)
  if (page.pathname === '/') {
    collection.push({ canonical, updated, markdown: await readFile('dist/index.md', 'utf8') })
    continue
  }
  const folder = join('dist', page.pathname)
  const doc = domino.createDocument(await readFile(join(folder, 'index.html'), 'utf8'))
  const main = doc.querySelector('main')
  if (!main || !main.querySelector('h1')) throw Error('Missing public page content for ' + canonical)
  for (const node of main.querySelectorAll('script, style, nav, [aria-hidden="true"]')) node.remove()
  for (const node of main.querySelectorAll('a[href],img[src]')) {
    const attr = node.localName === 'a' ? 'href' : 'src'
    node.setAttribute(attr, new URL(node.getAttribute(attr), page).href)
  }
  const markdown = toMarkdown.turndown(main.innerHTML) + '\n'
  await writeFile(join(folder, 'index.md'), markdown)
  if (['/developers/', '/about/', '/research/', '/press/'].includes(page.pathname) || /^\/(guides|learning-hub)\/[^/]+\/$/.test(page.pathname)) {
    collection.push({ canonical, updated, markdown })
  }
}

await writeFile('dist/llms-full.txt', collection.map(({ canonical, updated, markdown }) =>
  `Source: ${canonical}\nUpdated: ${updated}\n\n${markdown.trimEnd()}\n`).join('\n---\n\n'))
