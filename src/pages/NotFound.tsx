import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <Container className="section-y text-center">
      <h1 className="text-5xl">Page not found</h1>
      <p className="mt-3 text-brown/75">This page does not exist or has moved.</p>
      <Button to="/" className="mt-8">Back to home</Button>
    </Container>
  )
}
