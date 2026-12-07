import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { ARTICLES, ARTICLE_CATEGORIES } from '../data/articles';
import { STATUS_CONFIG } from '../data/statusConfig';
import ArticleCard from '../components/ArticleCard';

const VALID_SORTS = ['terbaru', 'terlama', 'judul'];

function normalizeStatus(value) {
  return value && Object.prototype.hasOwnProperty.call(STATUS_CONFIG, value) ? value : 'all';
}

function normalizeCategory(value) {
  return value && ARTICLE_CATEGORIES.includes(value) ? value : 'all';
}

function normalizeSort(value) {
  return VALID_SORTS.includes(value) ? value : 'terbaru';
}

export default function DirectoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get('q') || '';
  const selectedStatus = normalizeStatus(searchParams.get('status'));
  const selectedCategory = normalizeCategory(searchParams.get('category'));
  const selectedSort = normalizeSort(searchParams.get('sort'));

  const [searchQuery, setSearchQuery] = useState(urlQuery);

  useEffect(() => {
    setSearchQuery((prev) => (prev === urlQuery ? prev : urlQuery));
  }, [urlQuery]);

  const statusCounts = useMemo(() => {
    return ARTICLES.reduce((acc, article) => {
      acc[article.status] = (acc[article.status] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const updateParam = (key, value, defaultValue) => {
    const nextParams = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    const nextParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleStatusChange = (statusKey) => {
    updateParam('status', statusKey, 'all');
  };

  const handleCategoryChange = (e) => {
    updateParam('category', e.target.value, 'all');
  };

  const handleSortChange = (e) => {
    updateParam('sort', e.target.value, 'terbaru');
  };

  const handleReset = () => {
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedStatus !== 'all' ||
    selectedCategory !== 'all' ||
    selectedSort !== 'terbaru';

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = ARTICLES.filter((item) => {
      const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesStatus && matchesCategory && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (selectedSort === 'terlama') {
        return a.publishedAt.localeCompare(b.publishedAt);
      }
      if (selectedSort === 'judul') {
        return a.title.localeCompare(b.title, 'id');
      }
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [searchQuery, selectedStatus, selectedCategory, selectedSort]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Direktori Periksa Fakta</h1>
        <p className="text-stone-600">
          Cari dan filter hasil penelusuran informasi sejarah, cerita rakyat, maupun konten viral.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-stone-200 mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="relative md:col-span-6">
            <Search
              className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              aria-label="Cari berdasarkan topik, daerah, atau kata kunci"
              placeholder="Cari berdasarkan topik, daerah, atau kata kunci..."
              className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/40 focus:border-amber-700"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="directory-category" className="sr-only">
              Filter Kategori
            </label>
            <select
              id="directory-category"
              aria-label="Filter Kategori"
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-amber-600/40 focus:border-amber-700"
            >
              <option value="all">Semua Kategori</option>
              {ARTICLE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="directory-sort" className="sr-only">
              Urutkan Artikel
            </label>
            <select
              id="directory-sort"
              aria-label="Urutkan Artikel"
              value={selectedSort}
              onChange={handleSortChange}
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-amber-600/40 focus:border-amber-700"
            >
              <option value="terbaru">Urutkan: Terbaru</option>
              <option value="terlama">Urutkan: Terlama</option>
              <option value="judul">Urutkan: Judul (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter status klasifikasi">
          <span className="text-xs font-semibold text-stone-500 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" aria-hidden="true" /> Filter Label:
          </span>
          <button
            type="button"
            aria-pressed={selectedStatus === 'all'}
            onClick={() => handleStatusChange('all')}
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
              type="button"
              aria-pressed={selectedStatus === key}
              onClick={() => handleStatusChange(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedStatus === key
                  ? 'bg-amber-800 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cfg.label} ({statusCounts[key] || 0})
            </button>
          ))}
        </div>
      </div>

      {/* Ringkasan Hasil */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-stone-500">
        <p>
          Menampilkan <span className="font-semibold text-stone-700">{filteredArticles.length}</span> dari{' '}
          <span className="font-semibold text-stone-700">{ARTICLES.length}</span> telaah
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleReset}
            className="text-amber-800 font-semibold hover:underline"
          >
            Reset Pencarian
          </button>
        )}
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
            type="button"
            onClick={handleReset}
            className="mt-3 text-sm text-amber-800 font-semibold hover:underline"
          >
            Reset Pencarian
          </button>
        </div>
      )}
    </div>
  );
}
