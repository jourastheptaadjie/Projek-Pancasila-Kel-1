import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, Search } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto mb-6">
        <Compass className="w-8 h-8" aria-hidden="true" />
      </div>
      <p className="text-sm font-bold uppercase tracking-wider text-amber-800 mb-2">
        404 • Halaman Tidak Ditemukan
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mb-3">
        Jejak halaman yang Anda cari belum tersedia
      </h1>
      <p className="text-stone-600 max-w-xl mx-auto mb-8 leading-relaxed">
        Tautan mungkin sudah berubah atau alamat yang dimasukkan kurang tepat. Silakan kembali ke beranda atau telusuri direktori periksa fakta sejarah dan memori lokal kami.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to="/"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-semibold text-sm transition-colors"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          Kembali ke Beranda
        </Link>
        <Link
          to="/direktori"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 font-semibold text-sm transition-colors"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          Buka Direktori Cek Fakta
        </Link>
      </div>
    </section>
  );
}
