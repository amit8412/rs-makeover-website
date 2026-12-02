import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { isIP } from 'node:net'
import { fileURLToPath, URL } from 'node:url'
import { SEO_ROUTES, type PageSeo } from './src/data/seo'

function siteOrigin(value: string | undefined): string {
  if (!value?.trim()) return ''

  let url: URL
  try {
    url = new URL(value.trim())
  } catch {
    throw new Error('VITE_SITE_URL must be the approved public HTTPS origin.')
  }

  const hostname = url.hostname.replace(/^\[|\]$/g, '').toLowerCase()
  const reservedHost = hostname === 'localhost'
    || hostname.endsWith('.localhost')
    || ['.local', '.test', '.invalid', '.example'].some((suffix) => hostname.endsWith(suffix))
    || ['example.com', 'example.net', 'example.org'].some((domain) => hostname === domain || hostname.endsWith(`.${domain}`))
    || /^(your[-.]?domain|your[-.]?site|placeholder)(\.|$)/i.test(hostname)
    || isIP(hostname) !== 0

  if (url.protocol !== 'https:' || !hostname.includes('.') || reservedHost || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('VITE_SITE_URL must be the approved public HTTPS origin, without a path, query, or fragment.')
  }

  return url.origin
}

const SITE = siteOrigin(process.env.VITE_SITE_URL)

const escapeAttribute = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replaceMeta(html: string, key: string, value: string): string {
  const pattern = new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*("\\s*/?>)`, 'i')
  return html.replace(pattern, (_match, prefix: string, suffix: string) => `${prefix}${escapeAttribute(value)}${suffix}`)
}

function removeMeta(html: string, key: string): string {
  return html.replace(new RegExp(`<meta\\s+(?:name|property)="${key}"\\s+content="[^"]*"\\s*/?>\\s*`, 'i'), '')
}

function routeHtml(template: string, page: PageSeo): string {
  let html = template
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttribute(page.title)}</title>`)

  if (SITE) {
    const canonical = `${SITE}${page.path}`
    html = html.replace(/(<link rel="canonical" href=")[^"]*("\s*\/>)/i, (_match, prefix: string, suffix: string) => `${prefix}${escapeAttribute(canonical)}${suffix}`)
    const values: Array<[string, string]> = [
      ['og:url', canonical],
      ['og:image', `${SITE}/brand/og-image.jpg`],
      ['twitter:image', `${SITE}/brand/og-image.jpg`],
      ['description', page.description],
      ['robots', page.noindex ? 'noindex, nofollow' : 'index, follow'],
      ['og:title', page.title],
      ['og:description', page.description],
      ['twitter:title', page.title],
      ['twitter:description', page.description],
    ]
    for (const [key, value] of values) html = replaceMeta(html, key, value)
    return html
  }

  html = html.replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/i, '')
  for (const key of ['og:url', 'og:image', 'twitter:image']) html = removeMeta(html, key)
  const values: Array<[string, string]> = [
    ['description', page.description],
    ['robots', page.noindex ? 'noindex, nofollow' : 'index, follow'],
    ['og:title', page.title],
    ['og:description', page.description],
    ['twitter:title', page.title],
    ['twitter:description', page.description],
  ]
  for (const [key, value] of values) html = replaceMeta(html, key, value)
  return html
}

/** Fills absolute URLs in the HTML and writes robots.txt and sitemap.xml at build time. */
function seo(): Plugin {
  return {
    name: 'rs-seo',
    enforce: 'post',
    transformIndexHtml: (html) => html.split('__SITE_URL__').join(SITE),
    generateBundle(_options, bundle) {
      const robots = ['User-agent: *', 'Allow: /', 'Disallow: /admin/', 'Disallow: /booking/status', SITE ? `Sitemap: ${SITE}/sitemap.xml` : ''].filter(Boolean).join('\n') + '\n'
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })

      const index = bundle['index.html']
      if (index?.type === 'asset') {
        const template = typeof index.source === 'string' ? index.source : Buffer.from(index.source).toString('utf8')
        const home = SEO_ROUTES.find((page) => page.path === '/')
        if (home) index.source = routeHtml(template, home)
        for (const page of SEO_ROUTES) {
          if (page.path === '/') continue
          this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}/index.html`, source: routeHtml(template, page) })
        }
      }

      if (!SITE) {
        this.warn('VITE_SITE_URL is unset; sitemap.xml and absolute canonical/Open Graph URLs are omitted until the approved domain is configured.')
        return
      }
      const paths = SEO_ROUTES.map((page) => page.path)
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
    },
  }
}

export default defineConfig({
  plugins: [react(), seo()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
