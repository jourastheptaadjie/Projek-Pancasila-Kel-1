import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, BookOpen, Sparkles, Scale, ArrowUpRight } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { STATUS_CONFIG } from '../data/statusConfig';
import ArticleCard from '../components/ArticleCard';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const statusCounts = useMemo(() => {
    return ARTICLES.reduce((acc, article) => {
      acc[article.status] = (acc[article.status] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const latestArticles = useMemo(() => {
    return [...ARTICLES]
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .slice(0, 4);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      navigate('/direktori');
      return;
    }
    navigate(`/direktori?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-amber-50 to-stone-50 border-b border-stone-200 py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold mb-4">
            Verifikasi Etis • Lestarikan Memori Lokal
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
            Jaga Keakuratan Sejarah, Hormati Cerita Rakyat
          </h1>
          <p className="text-base sm:text-lg text-stone-600 max-w-2xl mx-auto mb-8">
            Telusuri kebenaran unggahan sejarah viral, identifikasi konten rekayasa AI, dan pahami batas antara fakta historis dengan kekayaan tradisi lisan Nusantara.
          </p>

          <form onSubmit={handleSearch} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search
                className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Cari klaim sejarah atau lokasi"
                placeholder="Cek klaim sejarah, candi, atau legenda viral..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-stone-300 bg-white text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-semibold transition-colors"
            >
              Periksa
            </button>
          </form>
        </div>
      </section>

      {/* Kategori Label */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => {
            const count = statusCounts[key] || 0;
            return (
              <Link
                key={key}
                to={`/direktori?status=${encodeURIComponent(key)}`}
                className="group block p-4 rounded-xl bg-white border border-stone-200 hover:border-amber-300 hover:shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-amber-600/40"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
                    {cfg.label}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-stone-400 group-hover:text-amber-800 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs text-stone-600 leading-relaxed mb-3">{cfg.description}</p>
                <span className="text-xs font-semibold text-amber-800">
                  {count} telaah
                </span>
              </Link>
            );
          })}
        </div>

        {/* Sorotan Klarifikasi Terbaru */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-stone-900">Telaah & Klarifikasi Terbaru</h2>
          <Link to="/direktori" className="text-sm font-semibold text-amber-800 hover:underline">
            Lihat Semua →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {latestArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {/* 3 Pilar Pendekatan */}
        <div className="mt-16 bg-stone-100 rounded-2xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <BookOpen className="w-7 h-7 text-amber-800 mb-3" aria-hidden="true" />
            <h3 className="font-bold text-stone-900 mb-1">Berbasis Sumber Primer</h3>
            <p className="text-sm text-stone-600">
              Setiap verifikasi merujuk pada prasasti, arsip museum, serta publikasi ilmiah arkeologi dan sejarah.
            </p>
          </div>
          <div>
            <Scale className="w-7 h-7 text-amber-800 mb-3" aria-hidden="true" />
            <h3 className="font-bold text-stone-900 mb-1">Tidak Mematikan Folklor</h3>
            <p className="text-sm text-stone-600">
              Mitos dan legenda lokal tidak dilabeli sebagai hoaks, melainkan ditempatkan sebagai warisan budaya takbenda.
            </p>
          </div>
          <div>
            <Sparkles className="w-7 h-7 text-amber-800 mb-3" aria-hidden="true" />
            <h3 className="font-bold text-stone-900 mb-1">Deteksi Konten AI</h3>
            <p className="text-sm text-stone-600">
              Mengedukasi publik untuk mengenali manipulasi gambar dan narasi sejarah buatan kecerdasan buatan.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
