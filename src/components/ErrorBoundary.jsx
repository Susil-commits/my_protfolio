import React from 'react';

/**
 * Enterprise-grade React Error Boundary with graceful fallback UI
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Portfolio ErrorBoundary caught an unhandled error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-obsidian flex items-center justify-center p-6 text-center">
          <div className="relative overflow-hidden max-w-md w-full p-8 rounded-2xl border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#07080a] backdrop-blur-2xl shadow-2xl space-y-6">
            <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#ff6363]/70 to-transparent" />
            <div className="w-12 h-12 mx-auto rounded-xl bg-rose-50 dark:bg-[#ff6363]/10 border border-rose-200/70 dark:border-[#ff6363]/25 flex items-center justify-center text-[#ff6363]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-pearl">Something went wrong</h2>
              <p className="text-sm text-mist mt-2 leading-relaxed">
                An unexpected interface error occurred. Please refresh to restore the workspace.
              </p>
            </div>
            <div className="pt-1">
              <button
                onClick={this.handleReload}
                className="btn-primary !py-2.5 !px-6 text-sm font-medium w-full justify-center"
              >
                Reload Portfolio
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
