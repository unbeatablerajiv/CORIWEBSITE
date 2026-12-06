import { createCoriHandler } from './server.mjs';

export function createNetlifyHandler(path, options) {
  const handler = createCoriHandler(options);
  return async (request, context = {}) => {
    const headers = new Headers();
    let status = 200;
    let responseBody;
    const response = {
      setHeader(name, value) { headers.set(name, value); },
      writeHead(code, values = {}) { status = code; for (const [name, value] of Object.entries(values)) headers.set(name, value); },
      end(body) { responseBody = body; }
    };
    let body;
    if (request.body) {
      const reader = request.body.getReader();
      const chunks = []; let size = 0;
      try {
        while (true) {
          const part = await reader.read(); if (part.done) break;
          size += part.value.byteLength;
          if (size > 16000) { await reader.cancel(); return Response.json({ error: 'Request too large.' }, { status: 413 }); }
          chunks.push(Buffer.from(part.value));
        }
        body = Buffer.concat(chunks).toString('utf8');
      } catch { return Response.json({ error: 'Invalid request body.' }, { status: 400 }); }
    }
    const requestHeaders = Object.fromEntries(request.headers);
    requestHeaders.host = new URL(request.url).host;
    await handler({ url: path, method: request.method, headers: requestHeaders, body, socket: { remoteAddress: context.ip || 'unknown' } }, response);
    return new Response(responseBody, { status, headers });
  };
}
