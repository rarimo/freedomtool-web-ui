// Keep this module compatible with the njs version in the pinned NGINX image.
// Markdown is opt-in. A wildcard alone keeps the browser representation.
function markdown(header) {
    var md = -1, html = -1, text = -1, any = -1;
    (header || '').toLowerCase().split(',').forEach(function (range) {
        var parts = range.trim().split(';');
        var type = parts.shift().trim(), q = 1;
        parts.forEach(function (param) {
            var kv = param.trim().split('=');
            if (kv[0].trim() === 'q') {
                var value = (kv[1] || '').trim();
                q = /^(?:0(?:\.[0-9]{0,3})?|1(?:\.0{0,3})?)$/.test(value) ? Number(value) : 0;
            }
        });
        if (type === 'text/markdown') md = Math.max(md, q);
        if (type === 'text/html') html = Math.max(html, q);
        if (type === 'text/*') text = Math.max(text, q);
        if (type === '*/*') any = Math.max(any, q);
    });
    return md > 0 && (html >= 0 ? md > html : md >= (text >= 0 ? text : any));
}

function pageFile(r) {
    return r.uri.replace(/index\.html$/, '') + (markdown(r.headersIn.Accept) ? 'index.md' : 'index.html');
}
function notFound(r) {
    return markdown(r.headersIn.Accept) ? '/404.md' : '/404.html';
}
export default { markdown, pageFile, notFound };
