import React from 'react';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[CRICKETVERSE ErrorBoundary caught error]:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-stadium-950 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white border border-stadium-700 rounded-2xl p-6 shadow-xl text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-stadium-800 border border-crimson-400/30 flex items-center justify-center text-crimson-500 mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h1 className="font-display font-bold text-2xl uppercase text-ink-900 tracking-wide">
              Arena Render Error
            </h1>
            <p className="text-xs text-ink-500 font-mono leading-relaxed">
              {this.state.error?.message || 'An unexpected rendering error occurred.'}
            </p>
            <div className="flex gap-2 justify-center pt-2">
              <button
                onClick={this.handleReload}
                className="bg-pitch-500 hover:bg-pitch-600 text-white font-display uppercase font-bold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reload Page
              </button>
              <button
                onClick={this.handleGoHome}
                className="bg-stadium-850 hover:bg-stadium-800 text-ink-700 font-display uppercase font-bold text-xs px-4 py-2 rounded-lg border border-stadium-700 flex items-center gap-1.5 transition-colors"
              >
                <Home className="w-3.5 h-3.5" /> Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
