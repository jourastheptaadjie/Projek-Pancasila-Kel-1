import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { ARTICLES, STATUS_CONFIG } from '../data/heritageData';
import ArticleCard from '../components/ArticleCard';

export default function DirectoryPage() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const filteredArticles = useMemo(() => {
    return ARTICLES.filter((item) => {
      const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
      const q = searchQuery.toLowerCase();
      const matchesQuery =
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [searchQuery, selectedStatus]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Direktori Periksa Fakta</h1>
        <p className="text-stone-600">
          Cari dan filter hasil penelusuran informasi sejarah, cerita rakyat, maupun konten viral.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-stone-200 mb-8 space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari berdasarkan topik, daerah, atau kata kunci..."
            className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-stone-500 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" /> Filter Label:
          </span>
          <button
            onClick={() => setSelectedStatus('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              selectedStatus === 'all'
                ? 'bg-stone-900 text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Semua ({ARTICLES.length})
          </button>
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
            <button
              key={key}
              onClick={() => setSelectedStatus(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedStatus === key
                  ? 'bg-amber-800 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cfg.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hasil Pencarian */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-stone-200">
          <p className="text-stone-600 font-medium">Tidak ada hasil yang cocok dengan pencarian Anda.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedStatus('all');
            }}
            className="mt-3 text-sm text-amber-800 font-semibold hover:underline"
          >
            Reset Pencarian
          </button>
        </div>
      )}
    </div>
  );
}
