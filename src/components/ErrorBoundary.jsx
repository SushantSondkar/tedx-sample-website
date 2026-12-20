import { Component } from 'react';
import { eventConfig } from '../data/event.js';

/**
 * Branded React Error Boundary fallback so unexpected runtime issues
 * gracefully present a stage-spotlight recovery card.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="fallback-screen" role="alert">
          <div className="fallback-card">
            <p className="fallback-code">Oops</p>
            <h1 className="fallback-title">The stage lights dimmed for a moment</h1>
            <p className="fallback-copy">
              Something went wrong while rendering {eventConfig.brand.fullName}. Reload the page
              to step back into the spotlight.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
