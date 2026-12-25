import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('[ESMORA WebGL Fallback]', error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(255,42,122,0.16),transparent_55%),radial-gradient(ellipse_at_20%_80%,rgba(147,51,234,0.14),transparent_55%)]"
        />
      );
    }
    return this.props.children;
  }
}
