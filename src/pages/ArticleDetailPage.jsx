import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  HeartHandshake,
  BookMarked,
  Copy,
  Check,
  Bookmark,
  BookmarkCheck,
  MessageCircle,
  Clock3,
} from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { STATUS_CONFIG } from '../data/statusConfig';
import StatusBadge from '../components/StatusBadge';
import ArticleCard from '../components/ArticleCard';
import { formatTanggalIndonesia } from '../utils/formatDate';
import { useFavorites } from '../context/FavoritesContext';

const REFERENCE_TYPE_STYLES = {
  Arsip: 'bg-amber-50 text-amber-900 border-amber-200',
  Jurnal: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Buku: 'bg-stone-100 text-stone-700 border-stone-200',
  Lembaga: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

function buildEthicalShareText(article) {
  const statusLabel = STATUS_CONFIG[article.status]?.label || 'Belum Terverifikasi';
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const lines = [
    `[Klarifikasi Etis â€” JejakFakta Heritage]`,
    `Status: ${statusLabel}`,
    `Topik: ${article.title}`,
    '',
    `Ringkasan Telaah:`,
    article.summary,
  ];

  if (article.culturalContext) {
    lines.push('', `Catatan Konteks Budaya:`, article.culturalContext);
  }

  if (currentUrl) {
    lines.push('', `Baca telaah lengkap & sumber rujukan:`, currentUrl);
  }

  lines.push('', 'Mari saling berbagi informasi sejarah dengan akurat sekaligus tetap menghormati memori lokal.');
  return lines.join('\n');
}

async function copyTextSafely(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Lanjut ke fallback textarea di bawah
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const article = ARTICLES.find((item) => item.id === slug);
  const { isFavorite, toggleFavorite } = useFavorites();

  const [copyState, setCopyState] = useState('idle'); // 'idle' | 'copied' | 'error'
  const copyTimerRef = useRef(null);

  useEffect(() => {
    setCopyState('idle');
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [slug]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    return ARTICLES.filter((item) => item.id !== article.id)
      .map((item) => {
        let score = 0;
        if (item.category === article.category) score += 2;
        if (item.status === article.status) score += 1;
        if (item.region === article.region) score += 3;
        const articleTerms = new Set(`${article.title} ${article.summary}`.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || []);
        const sharedTerms = (`${item.title} ${item.summary}`.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || []).filter((term) => articleTerms.has(term));
        score += Math.min(sharedTerms.length, 3) * 0.5;
        const reason = item.region === article.region
          ? 'daerah yang sama'
          : item.category === article.category
            ? 'tema yang sama'
            : item.status === article.status
              ? 'jenis telaah yang sama'
              : sharedTerms.length
                ? 'topik yang beririsan'
                : 'bacaan pilihan';
        return { item, score, reason };
      })
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return b.item.publishedAt.localeCompare(a.item.publishedAt);
      })
      .slice(0, 2)
      .map(({ item, reason }) => ({ ...item, recommendationReason: reason }));
  }, [article]);

  const handleCopyClarification = async () => {
    if (!article) return;
    const text = buildEthicalShareText(article);
    const success = await copyTextSafely(text);

    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }

    setCopyState(success ? 'copied' : 'error');
    copyTimerRef.current = setTimeout(() => {
      setCopyState('idle');
      copyTimerRef.current = null;
    }, 3000);
  };

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-stone-900 mb-2">Artikel tidak ditemukan</h1>
        <Link to="/direktori" className="text-amber-800 font-semibold hover:underline">
          â† Kembali ke Direktori
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <article className="max-w-3xl mx-auto">
        <Link
          to="/direktori"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Direktori
        </Link>

        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <StatusBadge status={article.status} size="lg" />
            {article.category && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-stone-100 text-stone-700 border border-stone-200">
                {article.category}
              </span>
            )}
            <span className="text-sm text-stone-500">
              {article.region} â€¢ {formatTanggalIndonesia(article.publishedAt)}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
            {article.title}
          </h1>
          <button type="button" onClick={() => toggleFavorite(article.id)} aria-pressed={isFavorite(article.id)} className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold border border-amber-300 text-amber-900 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-600/40">
            {isFavorite(article.id) ? <BookmarkCheck className="w-4 h-4" aria-hidden="true" /> : <Bookmark className="w-4 h-4" aria-hidden="true" />}
            {isFavorite(article.id) ? 'Tersimpan di Favorit' : 'Simpan ke Favorit'}
          </button>
        </div>

        {/* Kotak Klaim yang Beredar */}
        <div className="bg-stone-100 border-l-4 border-stone-400 p-5 rounded-r-xl mb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 mb-1.5">
            <AlertCircle className="w-4 h-4" aria-hidden="true" />
            Klaim / Narasi yang Beredar
          </div>
          <p className="text-stone-800 italic">"{article.claimSource}"</p>
        </div>

        {/* Ringkasan Kesimpulan + Aksi Salin Klarifikasi Etis */}
        <section className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <h2 className="text-xl font-bold text-stone-900">Kesimpulan Telaah</h2>
            <button
              type="button"
              onClick={handleCopyClarification}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors focus:outline-none focus:ring-2 focus:ring-amber-600/40 ${
                copyState === 'copied'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-white text-amber-900 border-amber-300 hover:bg-amber-50'
              }`}
            >
              {copyState === 'copied' ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Tersalin!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Salin Klarifikasi Etis
                </>
              )}
            </button>
          </div>
          <div className="sr-only" role="status" aria-live="polite">
            {copyState === 'copied' && 'Teks klarifikasi etis berhasil disalin ke papan klip.'}
            {copyState === 'error' && 'Gagal menyalin otomatis. Silakan salin teks secara manual.'}
          </div>
          {copyState === 'error' && (
            <p className="text-xs text-rose-700 mb-2">
              Browser tidak mengizinkan salin otomatis. Anda dapat menyalin ringkasan di bawah secara manual.
            </p>
          )}
          <p className="text-stone-700 leading-relaxed bg-white p-5 rounded-xl border border-stone-200">
            {article.summary}
          </p>
        </section>

        <details className="mb-8 bg-white rounded-xl border border-stone-200 group">
          <summary className="cursor-pointer list-none flex items-center justify-between gap-3 p-4 sm:p-5 font-semibold text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 rounded-xl">
            <span className="flex items-center gap-2"><Clock3 className="w-4 h-4 text-amber-800" aria-hidden="true" /> Riwayat perubahan telaah</span>
            <span className="text-xs text-stone-500 group-open:hidden">Buka</span><span className="text-xs text-stone-500 hidden group-open:inline">Tutup</span>
          </summary>
          <div className="px-5 pb-5">
            <p className="text-xs text-stone-600 mb-4">Tanggal publikasi awal dan revisi dicatat terpisah. Riwayat menampilkan perubahan yang tercatat pada artikel ini.</p>
            <ol className="border-l-2 border-amber-200 ml-2 space-y-4">
              <li className="relative pl-5">
                <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-amber-700 ring-4 ring-white" aria-hidden="true" />
                <p className="text-xs font-semibold text-stone-500">{formatTanggalIndonesia(article.publishedAt)} · Publikasi awal</p>
                <p className="text-sm text-stone-800 mt-0.5">Telaah pertama kali diterbitkan.</p>
              </li>
              {(article.revisions || []).map((revision, index) => <li key={`${revision.date}-${index}`} className="relative pl-5">
                <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-indigo-700 ring-4 ring-white" aria-hidden="true" />
                <p className="text-xs font-semibold text-stone-500">{formatTanggalIndonesia(revision.date)} · Revisi</p>
                <p className="text-sm font-semibold text-stone-900 mt-0.5">{revision.title}</p>
                {revision.summary && <p className="text-sm text-stone-700 mt-0.5">{revision.summary}</p>}
              </li>)}
              {(!article.revisions || article.revisions.length === 0) && <li className="pl-5 text-xs text-stone-500">Belum ada revisi setelah publikasi awal yang tercatat.</li>}
            </ol>
          </div>
        </details>
        {/* Hasil Penelusuran & Bukti */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-stone-900 mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            Hasil Penelusuran & Bukti
          </h2>
          <ul className="space-y-3 bg-white p-6 rounded-xl border border-stone-200">
            {article.investigation.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 text-stone-700 leading-relaxed">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Sorotan Etis: Konteks Budaya & Memori Lokal */}
        <section className="mb-8 bg-indigo-50/70 border border-indigo-200 p-6 rounded-2xl">
          <h2 className="text-lg font-bold text-indigo-950 mb-2 flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-indigo-700" aria-hidden="true" />
            Konteks Budaya & Menghargai Memori Lokal
          </h2>
          <p className="text-indigo-950/90 text-sm sm:text-base leading-relaxed">
            {article.culturalContext}
          </p>
        </section>

        {/* Daftar Pustaka Terstruktur */}
        <section className="border-t border-stone-200 pt-6">
          <h2 className="text-base font-bold text-stone-900 mb-3 flex items-center gap-1.5">
            <BookMarked className="w-4 h-4 text-stone-600" aria-hidden="true" />
            Sumber & Referensi Rujukan
          </h2>
          <ul className="space-y-2.5">
            {article.references.map((ref, idx) => {
              const typeBadgeStyle =
                REFERENCE_TYPE_STYLES[ref.type] || 'bg-stone-100 text-stone-700 border-stone-200';
              return (
                <li
                  key={idx}
                  className="bg-white p-3.5 rounded-xl border border-stone-200 flex flex-col sm:flex-row sm:items-start gap-2.5"
                >
                  <span
                    className={`inline-block self-start shrink-0 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${typeBadgeStyle}`}
                  >
                    {ref.type}
                  </span>
                  <div className="text-sm text-stone-700 leading-snug">
                    <p className="font-semibold text-stone-900">{ref.title}</p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {ref.publisher}
                      {ref.year ? ` (${ref.year})` : ''}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </article>

      <div className="max-w-3xl mx-auto mt-8 p-5 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-indigo-950">Ada pandangan yang berbeda?</h2>
          <p className="text-sm text-indigo-950/80 mt-1">Latih cara menanggapinya dengan santun dan terbuka.</p>
        </div>
        <Link to={`/dialog?artikel=${article.id}`} className="inline-flex items-center justify-center gap-2 shrink-0 px-4 py-2.5 rounded-lg bg-indigo-800 text-white text-sm font-semibold hover:bg-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-600/40">
          <MessageCircle className="w-4 h-4" aria-hidden="true" /> Buka Ruang Dialog
        </Link>
      </div>

      {/* Telaah Terkait */}
      {relatedArticles.length > 0 && (
        <section className="mt-14 pt-8 border-t border-stone-200">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-stone-900">Telaah Terkait</h2>
            <Link to="/direktori" className="text-sm font-semibold text-amber-800 hover:underline">
              Jelajahi Direktori â†’
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedArticles.map((related) => (
              <ArticleCard key={related.id} article={related} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
