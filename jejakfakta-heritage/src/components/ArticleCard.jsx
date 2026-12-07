import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight, Bookmark, BookmarkCheck } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatTanggalIndonesia } from '../utils/formatDate';
import { useFavorites } from '../context/FavoritesContext';

export default function ArticleCard({ article }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(article.id);
  return (
    <article className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <StatusBadge status={article.status} />
            {article.category && (
              <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-stone-100 text-stone-600 border border-stone-200">
                {article.category}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-stone-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {article.region}
            </span>
            <button type="button" onClick={() => toggleFavorite(article.id)} aria-pressed={favorite} aria-label={favorite ? `Hapus ${article.title} dari favorit` : `Simpan ${article.title} ke favorit`} title={favorite ? 'Hapus dari favorit' : 'Simpan ke favorit'} className={`p-1.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600/40 ${favorite ? 'text-amber-900 bg-amber-50' : 'text-stone-500 hover:text-amber-900 hover:bg-amber-50'}`}>
              {favorite ? <BookmarkCheck className="w-4 h-4" aria-hidden="true" /> : <Bookmark className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <h3 className="text-lg font-bold text-stone-900 leading-snug mb-2">
          <Link to={`/klarifikasi/${article.id}`} className="hover:text-amber-800 transition-colors">
            {article.title}
          </Link>
        </h3>

        {article.recommendationReason && <p className="inline-flex items-center gap-1 px-2 py-1 mb-2 rounded-md bg-indigo-50 text-indigo-800 text-[11px] font-medium">Direkomendasikan · {article.recommendationReason}</p>}
        <p className="text-sm text-stone-600 line-clamp-3 mb-4">
          {article.summary}
        </p>
      </div>

      <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
        <span className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          {formatTanggalIndonesia(article.publishedAt)}
        </span>
        <Link
          to={`/klarifikasi/${article.id}`}
          className="inline-flex items-center gap-1 font-semibold text-amber-800 hover:text-amber-950"
        >
          Baca Telaah
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
