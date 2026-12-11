import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'
import accept from '../nginx/accept.js'

test('HTML is the default and explicit preferences are respected', () => {
  for (const [header, md] of [
    ['', false], ['*/*', false], ['text/*', false], ['text/html,*/*', false],
    ['text/markdown', true], ['text/markdown,*/*', true], ['text/markdown;q=0', false],
    ['text/markdown;q=0.3,text/html;q=0.8', false], ['text/markdown;q=0.8,text/html;q=0.3', true],
    ['text/markdown,text/html', false], ['TEXT/MARKDOWN; q=1.0', true],
    ['text/markdown;q=0.1,*/*;q=0.9', false], ['application/json', false],
  ]) assert.equal(accept.markdown(header), md, header)
})

const browserScript = await readFile('public/webmcp.js', 'utf8')
async function loadBrowser(target, fetch) {
  const tools = new Map()
  const context = { registerTool: t => { assert.ok(!tools.has(t.name)); tools.set(t.name, t) } }
  vm.runInNewContext(browserScript, { document: target === 'document' ? {modelContext: context} : {},
    navigator: target === 'navigator' ? {modelContext: context} : {}, URL, fetch, console })
  await new Promise(resolve => setImmediate(resolve))
  return tools
}
test('only the five read-only WebMCP functions are registered when supported', async () => {
  assert.equal((await loadBrowser()).size, 0)
  for (const provider of ['document', 'navigator']) {
    const requests = []
    const tools = await loadBrowser(provider, async (url, init) => {
      requests.push([url, init])
      return url === '/ask' ? Response.json({results: [{url: 'https://freedomtool.org/'}]})
        : new Response('# Guide', {headers: {'Content-Type': 'text/markdown'}})
    })
    assert.deepEqual([...tools.keys()].sort(), ['ask_freedom_tool','find_public_deployments','get_deployment_guide','get_poll_creation_link','get_protocol_documentation'])
    for (const tool of tools.values()) {
      assert.equal(tool.annotations.readOnlyHint, true)
      await tool.execute(tool.name === 'ask_freedom_tool' ? {query:'Public guide?'} : {})
    }
    assert.deepEqual(requests.map(r => r[0]), ['/ask','/guides/self-host-freedom-tool/','/learning-hub/incognito-voting/'])
    assert.ok(requests.slice(1).every(r => r[1].headers.Accept === 'text/markdown'))
    assert.equal(JSON.parse(requests[0][1].body).meta.remember, false)
    assert.ok(requests.every(r => r[1].credentials === 'omit'))
    await assert.rejects(tools.get('ask_freedom_tool').execute({query:''}))
  }
})
test('reports an application-level failure without inventing results', async () => {
  const tools = await loadBrowser('document', async () => Response.json({_meta: {response_type:'failure'}}))
  assert.equal((await tools.get('ask_freedom_tool').execute({query:'Public guides?'})).available, false)
})
