import { Component, type ErrorInfo, type ReactNode } from 'react'

interface State { hasError: boolean }

/** Catches unexpected render errors so visitors never see a blank page. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State { return { hasError: true } }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled UI error:', error, info.componentStack)
  }

  render(): ReactNode {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
        <h1 className="text-4xl">Something went wrong</h1>
        <p className="mt-3 max-w-md text-brown/75">The page could not load. Refresh to try again.</p>
        <button onClick={() => window.location.reload()} className="mt-6 rounded-full bg-rosegold px-7 py-3 text-sm font-medium text-white">
          Refresh page
        </button>
      </div>
    )
  }
}
