// Register only document retrieval and link lookup. Never forward browser credentials.
(() => {
  const context = document.modelContext || navigator.modelContext
  if (typeof context?.registerTool !== 'function') return
  const empty = { type: 'object', properties: {}, additionalProperties: false }
  const publicUrl = path => new URL(path, 'https://freedomtool.org').href
  const guide = '/guides/self-host-freedom-tool/'
  const history = '/learning-hub/incognito-voting/'
  async function readPage(path, signal) {
    const response = await fetch(path, { headers: { Accept: 'text/markdown' }, credentials: 'omit', signal })
    if (!response.ok || !response.headers.get('content-type')?.startsWith('text/markdown'))
      throw Error('Public guide unavailable. Read ' + publicUrl(path))
    return { url: publicUrl(path), markdown: await response.text() }
  }
  async function ask(query, signal) {
    if (typeof query !== 'string' || !query.trim() || query.length > 2000)
      throw Error('Supply a public documentation question of 1–2000 characters.')
    const response = await fetch('/ask', {
      method: 'POST', credentials: 'omit', signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ query: { text: query.trim() }, prefer: { mode: 'list', limit: 5 },
        meta: { version: '0.55', remember: false } }),
    })
    const result = response.ok && await response.json()
    if (!result || result._meta?.response_type === 'failure' || !Array.isArray(result.results))
      return { available: false, message: 'Public search is unavailable.', guides: publicUrl('/guides/'), articles: publicUrl('/learning-hub/') }
    return { available: true, results: result.results }
  }
  const register = (name, description, inputSchema, execute) => {
    Promise.resolve().then(() => context.registerTool({
      name, description, inputSchema, execute,
      annotations: { readOnlyHint: true },
    })).catch(error => console.warn('WebMCP registration failed for', name, error.name))
  }
  register('ask_freedom_tool', 'Search published Freedom Tool documentation. Use only public questions.',
    { type: 'object', properties: { query: { type: 'string', minLength: 1, maxLength: 2000 } }, required: ['query'], additionalProperties: false },
    ({query}, options) => ask(query, options?.signal))
  register('get_poll_creation_link', 'Return the official organizer link without opening or creating a poll.', empty,
    async () => ({ url: publicUrl('/#/polls/new') }))
  register('get_deployment_guide', 'Read the public self-hosting and pilot verification guide.', empty,
    (_, options) => readPage(guide, options?.signal))
  register('get_protocol_documentation', 'Find the official Freedom Tool technical documentation and public API specification.', empty,
    async () => ({ protocol: 'https://docs.rarimo.com/freedom-tool/', api: publicUrl('/developers/api/'), openapi: publicUrl('/openapi.json') }))
  register('find_public_deployments', 'Read the published Incognito Voting case study and browse the public Learning Hub.', empty,
    async (_, options) => ({ caseStudy: await readPage(history, options?.signal), articles: publicUrl('/learning-hub/') }))
})()
