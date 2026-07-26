import { Component } from 'react';

/**
 * ErrorBoundary — Top-level React Error Boundary
 * Catches unhandled runtime errors in the component tree and renders a fallback UI.
 * Wrap around <App /> in main.jsx for global crash protection.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    this.setState({ info });
    console.error('[ErrorBoundary] Uncaught error:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, info: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0b0f17] px-6">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 rounded-2xl bg-rose-100 dark:bg-rose-950/40 flex items-center justify-center mx-auto mb-6 text-4xl">
              💥
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
              Something went wrong
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
              An unexpected error occurred. Please try reloading the page or returning to the dashboard.
            </p>
            {this.state.error && (
              <details className="mb-6 text-left bg-slate-100 dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
                <summary className="text-xs font-bold text-rose-500 cursor-pointer">
                  Error Details
                </summary>
                <pre className="text-xs text-slate-600 dark:text-slate-300 mt-2 overflow-auto whitespace-pre-wrap">
                  {this.state.error.message}
                </pre>
              </details>
            )}
            <button
              onClick={this.handleReset}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
