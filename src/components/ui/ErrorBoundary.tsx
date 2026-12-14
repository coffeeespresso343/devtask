import { Component, type ErrorInfo, type ReactNode } from "react";

interface State {
  failed: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFormError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(error, errorInfo.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div
        role="alert"
        className="mx-auto max-w-sm rounded-card border border-line bg-card p-6 text-center"
      >
        <p className="font-bold">Something went wrong</p>
        <p className="mt-1 text-sm text-muted">
          Your data is safe in this browser.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-xl bg-elevated px-4 py-2 text-sm font-semibold"
        >
          Reload
        </button>
      </div>
    );
  }
}
