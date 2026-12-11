// The public agent answers from this fixed directory and has no upstream services.
var guides = [
    {
        path: 'self-host-freedom-tool',
        title: 'How to self-host Freedom Tool and verify a pilot ballot',
        summary: 'Build a pilot, rehearse a ballot and reproduce the observer’s count.',
        topics: /self[- ]?host|deploy|pilot|rehears|laptop|tally|recount|result|verify the count|observer.s count/gi
    },
    {
        path: 'privacy-and-security',
        title: 'What can an observer learn from a private ballot?',
        summary: 'Trace what a service operator or public observer could learn about a voter.',
        topics: /privacy|private|security|anonym|coerc|link.{0,24}(vote|identity|passport)|trace|observer|surveillance|secret ballot/gi
    },
    {
        path: 'zero-knowledge-voter-eligibility',
        title: 'How do you prove a voter is old enough?',
        summary: 'Understand eligibility proofs, age checks and how a poll detects a second vote.',
        topics: /eligib|old enough|\bage\b|citizenship|nullifier|double.vot|twice|duplicate|zero.knowledge|passport proof/gi
    },
    {
        path: 'privacy-preserving-civic-consultations',
        title: 'Who gets to call a civic vote?',
        summary: 'Define the constituency, publish the rules and explain what the outcome establishes.',
        topics: /consultation|constituen|legitima|mandate|diaspora|protest|civic vote|who (can|gets to) (call|organize)|ground rules/gi
    },
    {
        path: 'compare-online-voting-tools',
        title: 'Which online voting tool fits the question?',
        summary: 'Compare an open poll, a membership ballot and a passport-based ballot.',
        topics: /compar|alternative|versus|\bvs\b|which.{0,24}(tool|platform)|choos.{0,24}(tool|platform)|membership list|open link/gi
    }
];

function recommendation(question) {
    var scores = guides.map(function (guide) {
        return (question.match(guide.topics) || []).length;
    });
    var highest = Math.max.apply(null, scores);
    var answers = guides.filter(function (_, i) { return scores[i] === highest; });
    var descriptions = answers.map(function (guide) {
        var anchor = guide.path === 'self-host-freedom-tool' && /result|tally|recount|check the count/i.test(question) ? '#result' : '';
        return guide.title + '\n' + guide.summary + '\nhttps://freedomtool.org/guides/' + guide.path + '/' + anchor;
    });
    if (!highest) descriptions.unshift('Which organizer topic do you need? The available guides are listed below.');
    return descriptions.join('\n\n');
}

function fail(r, id, code, reason) {
    r.return(200, JSON.stringify({jsonrpc: '2.0', id: id, error: {code: code, message: reason}}));
}

function handle(r) {
    r.headersOut['Cache-Control'] = 'no-store';
    if (r.method !== 'POST') {
        r.headersOut.Allow = 'POST';
        return r.return(405);
    }
    if (!/^application\/json(?:\s*;|$)/i.test(r.headersIn['Content-Type'] || '')) return r.return(415);
    r.headersOut['Content-Type'] = 'application/json';
    var call;
    try { call = JSON.parse(r.requestText || ''); }
    catch (error) { return fail(r, null, -32700, 'Invalid JSON'); }
    if (!call || call.jsonrpc !== '2.0' || typeof call.method !== 'string' ||
        (typeof call.id !== 'string' && typeof call.id !== 'number')) {
        return fail(r, null, -32600, 'Expected a JSON-RPC request with an id');
    }
    var version = r.headersIn['A2A-Version'];
    if (version && version !== '1.0') return fail(r, call.id, -32009, 'Supported A2A version is 1.0');
    if (call.method === 'SendStreamingMessage') return fail(r, call.id, -32004, 'Only direct message replies are available');
    if (call.method !== 'SendMessage') return fail(r, call.id, -32601, 'Method not found');
    var config = call.params && call.params.configuration;
    if (config && config.taskPushNotificationConfig) return fail(r, call.id, -32003, 'Push notifications are unavailable');
    var modes = config && config.acceptedOutputModes;
    if (modes && !Array.isArray(modes)) return fail(r, call.id, -32602, 'Expected a list of output modes');
    if (modes && modes.length && !modes.some(function (mode) {
        return mode === 'text/plain' || mode === 'text/*' || mode === '*/*';
    })) return fail(r, call.id, -32005, 'Guide replies use text/plain');
    var message = call.params && call.params.message;
    if (!message || message.role !== 'ROLE_USER' || typeof message.messageId !== 'string' || !message.messageId ||
        !Array.isArray(message.parts) || !message.parts.length ||
        (message.contextId !== undefined && typeof message.contextId !== 'string')) {
        return fail(r, call.id, -32602, 'Expected a user message with a messageId and text parts');
    }
    if (message.taskId) return fail(r, call.id, -32001, 'Task not found');
    var text = [];
    for (var i = 0; i < message.parts.length; i++) {
        var part = message.parts[i];
        if (!part || typeof part.text !== 'string' || part.raw !== undefined || part.url !== undefined ||
            part.data !== undefined || (part.mediaType && part.mediaType !== 'text/plain')) {
            return fail(r, call.id, -32005, 'Only plain text is supported');
        }
        text.push(part.text);
    }
    var question = text.join(' ').trim();
    if (!question) return fail(r, call.id, -32602, 'Provide a guide topic or question');
    var requestId = r.variables.request_id;
    var reply = {
        messageId: 'reply-' + requestId,
        contextId: message.contextId || 'guide-' + requestId,
        role: 'ROLE_AGENT',
        parts: [{text: recommendation(question)}]
    };
    r.return(200, JSON.stringify({jsonrpc: '2.0', id: call.id, result: {message: reply}}));
}

export default { handle };
