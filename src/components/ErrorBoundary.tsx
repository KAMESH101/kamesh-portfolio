import { Component, type ReactNode } from 'react'
import { site } from '../data/site'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="wrap grid min-h-dvh content-center justify-items-start gap-5">
        <h1 className="title">Something went wrong on this page.</h1>
        <p className="max-w-prose text-lg text-soft">
          Reload to try again. You can also email me at{' '}
          <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <button type="button" onClick={() => location.assign('/')} className="min-h-12 rounded-full bg-violet px-6 font-semibold text-plum">
          Reload the home page
        </button>
      </main>
    )
  }
}
