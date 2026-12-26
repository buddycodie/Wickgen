import { Component } from "react";
import { Link } from "react-router-dom";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Intentionally avoid exposing stack traces or internal state in production UI.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-white text-[#1d1d1f] flex flex-col items-center justify-center px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6e6e73] mb-4">
            WICKGEN
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] font-display mb-4">
            Something went wrong.
          </h1>
          <p className="text-sm sm:text-base text-[#6e6e73] max-w-md leading-relaxed mb-8">
            An unexpected display error occurred. Please reload the page or return
            to the home page.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-black text-white hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Reload Page
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold border border-slate-300 text-[#1d1d1f] hover:bg-slate-100 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
