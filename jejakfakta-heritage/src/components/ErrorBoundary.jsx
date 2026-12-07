import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught an unexpected error:', error, errorInfo);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <section className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center" role="alert">
          <div className="bg-white rounded-2xl border border-stone-200 p-8 shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto mb-5">
              <AlertTriangle className="w-7 h-7" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-stone-900 mb-2">
              Terjadi kendala saat menampilkan halaman
            </h1>
            <p className="text-sm text-stone-600 mb-6 leading-relaxed">
              Mohon maaf, aplikasi mengalami kesalahan yang tidak terduga. Anda dapat memuat ulang halaman atau kembali ke beranda.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-semibold text-sm transition-colors"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Muat Ulang Halaman
              </button>
              <a
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-sm transition-colors"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                Kembali ke Beranda
              </a>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
