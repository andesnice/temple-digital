// Only the already-public project feed is relayed. No credentials, writes or arbitrary URLs.
const PUBLIC_FEED = 'https://zero-n8n.duckdns.org/webhook/personal-site-projects-v1';
const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

function json(body, status = 200, head = false) {
  return new Response(head ? null : JSON.stringify(body), { status, headers: HEADERS });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/public-projects') return env.ASSETS.fetch(request);
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response(null, { status: 405, headers: { ...HEADERS, Allow: 'GET, HEAD' } });
    }
    const head = request.method === 'HEAD';
    if (url.search) return json({ error: 'Query parameters are not supported' }, 400, head);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    try {
      const upstream = await fetch(PUBLIC_FEED, {
        method: 'GET', headers: { Accept: 'application/json' },
        redirect: 'error', cache: 'no-store', signal: controller.signal,
      });
      if (!upstream.ok) throw new Error('Feed unavailable');
      const text = await upstream.text();
      if (text.length > 1024 * 1024) throw new Error('Feed too large');
      const data = JSON.parse(text);
      if (!Array.isArray(data.projects)) throw new Error('Invalid feed');
      // Explicit output allowlist: no private fields, response headers or cookies forwarded.
      const projects = data.projects.filter(item => item && typeof item.title === 'string' && item.title.trim()).map(item => {
        const result = { title: item.title };
        for (const key of ['summary', 'category']) if (typeof item[key] === 'string') result[key] = item[key];
        if (typeof item.url === 'string') {
          try {
            const target = new URL(item.url);
            if (['https:', 'http:'].includes(target.protocol)) result.url = target.href;
          } catch { /* A missing link does not hide the public project. */ }
        }
        return result;
      });
      return json({ projects }, 200, head);
    } catch {
      return json({ error: 'Public project feed temporarily unavailable' }, 503, head);
    } finally {
      clearTimeout(timer);
    }
  },
};
