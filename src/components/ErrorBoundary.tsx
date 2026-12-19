import React from 'react';
import {AlertTriangle, RotateCcw} from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  {children: React.ReactNode},
  ErrorBoundaryState
> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = {hasError: false, message: ''};
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let message = 'An sami wata matsala ta ɗan lokaci. Don Allah sake gwadawa.';
    try {
      const parsed = JSON.parse(error.message) as {error?: string};
      if (parsed.error && parsed.error.toLowerCase().includes('quota')) {
        message =
          'An cika iyakar ajiyar gajimare ta yau. Karatunka yana nan lafiya a kan wayarka; ajiyar gajimare za ta ci gaba gobe.';
      }
    } catch {
      // Keep default friendly message
    }
    return {hasError: true, message};
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('App ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F6F8FC] dark:bg-[#050D1E] px-5">
          <div className="max-w-sm w-full rounded-2xl bg-white dark:bg-[#0A1935] border border-slate-200 dark:border-[#1A3361] p-6 text-center space-y-4 shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94]">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <h1 className="font-display text-xl font-bold text-[#081732] dark:text-white">
                Ɗalibin Sunnah
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {this.state.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="tap-press min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reload App</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
