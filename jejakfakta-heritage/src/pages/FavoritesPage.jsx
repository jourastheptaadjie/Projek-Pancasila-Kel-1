import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Heart } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import { useFavorites } from '../context/FavoritesContext';

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const favorites = useMemo(() => ARTICLES.filter((article) => favoriteIds.includes(article.id)), [favoriteIds]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Artikel Favorit</h1>
        <div className="flex flex-wrap items-center gap-2 text-stone-600">
          <p>Kumpulan telaah pilihan Anda.</p>
          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">{favorites.length} artikel</span>
        </div>
      </div>
      {favorites.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {favorites.map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      ) : (
        <div className="bg-white border border-stone-200 rounded-2xl p-8 sm:p-12 text-center">
          <Bookmark className="w-8 h-8 text-amber-800 mx-auto mb-3" aria-hidden="true" />
          <p className="font-semibold text-stone-900">Belum ada artikel favorit</p>
          <p className="text-sm text-stone-600 mt-1 mb-4">Simpan artikel dari kartu atau halaman telaah untuk membacanya lagi.</p>
          <Link to="/direktori" className="text-sm font-semibold text-amber-800 hover:underline">Jelajahi direktori</Link>
        </div>
      )}
      <p className="mt-6 flex items-start gap-2 text-xs text-stone-500"><Heart className="w-4 h-4 shrink-0 text-amber-800" aria-hidden="true" />Favorit disimpan di browser perangkat ini. Anda dapat menghapusnya kapan saja dengan menekan ikon penanda pada kartu artikel.</p>
    </div>
  );
}
