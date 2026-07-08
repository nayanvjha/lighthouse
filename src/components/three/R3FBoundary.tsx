import { Component, type ReactNode } from 'react'

/** Catches WebGL/R3F errors and renders a fallback instead of crashing the page. */
export class R3FBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}
