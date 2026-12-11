// Derive the agent representation from the same published HTML as the browser.
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import domino from '@mixmark-io/domino'
import Turndown from 'turndown'
import { gfm } from 'turndown-plugin-gfm'

const toMarkdown = new Turndown({headingStyle: 'atx', codeBlockStyle: 'fenced'}).use(gfm)
const origin = 'https://freedomtool.org'
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
for (const [, canonical] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const page = new URL(canonical)
  if (page.origin !== origin || page.pathname === '/') continue
  const folder = join('dist', page.pathname)
  const doc = domino.createDocument(await readFile(join(folder, 'index.html'), 'utf8'))
  const main = doc.querySelector('main')
  if (!main || !main.querySelector('h1')) throw Error('Missing public page content for ' + canonical)
  for (const node of main.querySelectorAll('script, style, nav, [aria-hidden="true"]')) node.remove()
  for (const node of main.querySelectorAll('a[href],img[src]')) {
    const attr = node.localName === 'a' ? 'href' : 'src'
    node.setAttribute(attr, new URL(node.getAttribute(attr), page).href)
  }
  await writeFile(join(folder, 'index.md'), toMarkdown.turndown(main.innerHTML) + '\n')
}
