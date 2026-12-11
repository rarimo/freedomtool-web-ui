// Discover the endpoint and protocol through the public card, like an A2A client.
import assert from 'node:assert/strict'
const base = process.argv[2] || 'http://127.0.0.1:8080'
const cardResponse = await fetch(base + '/.well-known/agent-card.json')
assert.equal(cardResponse.status, 200)
assert.match(cardResponse.headers.get('content-type'), /application\/json/)
const card = await cardResponse.json()
const api = card.supportedInterfaces.find(i => i.protocolBinding === 'JSONRPC')
assert.equal(api.protocolVersion, '1.0')
assert.equal(new URL(api.url).origin, 'https://freedomtool.org')
assert.ok(card.skills.some(s => s.id === 'find-organizer-guide'))
const endpoint = new URL(new URL(api.url).pathname, base)
const headers = {'Content-Type': 'application/json', 'A2A-Version': api.protocolVersion}
const request = text => ({
  jsonrpc: '2.0', id: 'lookup', method: 'SendMessage',
  params: {message: {role: 'ROLE_USER', parts: [{text}], messageId: 'question', contextId: 'guide-test'}}
})
async function post(body, extraHeaders = {}) {
  const res = await fetch(endpoint, {method: 'POST', headers: {...headers, ...extraHeaders}, body})
  assert.equal(res.status, 200)
  return res.json()
}
const questions = [
  ['How do I independently check a pilot ballot result?', 'self-host-freedom-tool/#result'],
  ['Can someone link a vote to my passport?', 'privacy-and-security/'],
  ['How do I prevent someone from voting twice?', 'zero-knowledge-voter-eligibility/'],
  ['Who gets to call a civic vote?', 'privacy-preserving-civic-consultations/'],
  ['Which voting platform should I choose?', 'compare-online-voting-tools/']
]
const replyIds = new Set()
for (const [question, target] of questions) {
  const reply = await post(JSON.stringify(request(question)))
  assert.equal(reply.id, 'lookup')
  const message = reply.result.message
  assert.equal(message.role, 'ROLE_AGENT')
  assert.equal(message.contextId, 'guide-test')
  assert.ok(message.messageId)
  replyIds.add(message.messageId)
  const link = 'https://freedomtool.org/guides/' + target
  assert.deepEqual(message.parts[0].text.match(/https:\/\/\S+/g), [link])
  const guide = await fetch(base + new URL(link).pathname)
  assert.equal(guide.status, 200)
  if (new URL(link).hash) assert.ok((await guide.text()).includes('id="result"'))
}
assert.equal(replyIds.size, questions.length)
const fallback = await post(JSON.stringify(request('Where should I start?')))
assert.equal(fallback.result.message.parts[0].text.match(/https:\/\/freedomtool\.org\/guides\//g).length, 5)
const writeRequest = {...request(''), method: 'CreatePoll'}
assert.equal((await post(JSON.stringify(writeRequest))).error.code, -32601)
assert.equal((await post('{')).error.code, -32700)
assert.equal((await post(JSON.stringify(request(' ')))).error.code, -32602)
const nonText = request('')
nonText.params.message.parts = [{data: {}}]
assert.equal((await post(JSON.stringify(nonText))).error.code, -32005)
assert.equal((await post(JSON.stringify(request('pilot')), {'A2A-Version': '0.2'})).error.code, -32009)
assert.equal((await fetch(endpoint)).status, 405)
console.log('Passed A2A discovery, five guide recommendations and destinations, fallback, and protocol error checks.')
