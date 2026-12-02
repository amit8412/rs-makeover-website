import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getPageSeo } from '@/data/seo'

export function useDocumentTitle(title?: string): void {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = getPageSeo(pathname, title)
    document.title = page.title

    const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attribute, key)
        document.head.append(tag)
      }
      tag.content = content
    }

    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', page.noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)

    const canonicalUrl = new URL(pathname, window.location.origin).href
    setMeta('property', 'og:url', canonicalUrl)
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = canonicalUrl
  }, [pathname, title])
}
