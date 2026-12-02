import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'

export default function RouteError() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : 'This page failed to load.'
  return (
    <Container className="section-y text-center">
      <h1 className="text-5xl">Something went wrong</h1>
      <p className="mt-3 text-brown/75">{message}</p>
      <Button to="/" className="mt-8">Back to home</Button>
    </Container>
  )
}
