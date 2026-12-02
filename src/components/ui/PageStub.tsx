import { useEffect } from 'react'
import Container from '@/components/ui/Container'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

/** Temporary page body used until each page is built in later steps. */
export default function PageStub({ title, note }: { title: string; note: string }) {
  useDocumentTitle(title)
  useEffect(() => {
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'
    document.head.appendChild(m); return () => { m.remove() }
  }, [])
  return (
    <Container className="section-y">
      <h1 className="text-5xl sm:text-6xl">{title}</h1>
      <p className="mt-4 max-w-xl text-brown/75">{note}</p>
    </Container>
  )
}
