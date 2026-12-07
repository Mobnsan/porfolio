import files from './manifest.js'

const headersFor = (path, type) => ({
  'content-type': type,
  'cache-control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
})

export default {
  async fetch(request) {
    const url = new URL(request.url)
    let path = decodeURIComponent(url.pathname)
    if (path.endsWith('/')) path += 'index.html'
    let hit = files[path]
    if (!hit && !path.startsWith('/assets/')) { path = '/index.html'; hit = files[path] }
    if (!hit) return new Response('Not found', { status: 404 })
    const [body, type] = hit
    if (request.method === 'HEAD') return new Response(null, { headers: headersFor(path, type) })
    return new Response(body, { headers: headersFor(path, type) })
  },
}
