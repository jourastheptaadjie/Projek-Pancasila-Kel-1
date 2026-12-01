import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle, CheckCircle2, HeartHandshake, BookMarked } from 'lucide-react';
import { ARTICLES } from '../data/heritageData';
import StatusBadge from '../components/StatusBadge';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const article = ARTICLES.find((item) => item.id === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-stone-900 mb-2">Artikel tidak ditemukan</h2>
        <Link to="/direktori" className="text-amber-800 font-semibold hover:underline">
          ← Kembali ke Direktori
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <Link
        to="/direktori"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Direktori
      </Link>

      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <StatusBadge status={article.status} size="lg" />
          <span className="text-sm text-stone-500">
            {article.region} • {article.date}
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
          {article.title}
        </h1>
      </div>

      {/* Kotak Klaim yang Beredar */}
      <div className="bg-stone-100 border-l-4 border-stone-400 p-5 rounded-r-xl mb-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-500 mb-1.5">
          <AlertCircle className="w-4 h-4" />
          Klaim / Narasi yang Beredar
        </div>
        <p className="text-stone-800 italic">"{article.claimSource}"</p>
      </div>

      {/* Ringkasan Kesimpulan */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-stone-900 mb-2">Kesimpulan Telaah</h2>
        <p className="text-stone-700 leading-relaxed bg-white p-5 rounded-xl border border-stone-200">
          {article.summary}
        </p>
      </section>

      {/* Hasil Penelusuran & Bukti */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-stone-900 mb-3 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-700" />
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
          <HeartHandshake className="w-5 h-5 text-indigo-700" />
          Konteks Budaya & Menghargai Memori Lokal
        </h2>
        <p className="text-indigo-950/90 text-sm sm:text-base leading-relaxed">
          {article.culturalContext}
        </p>
      </section>

      {/* Daftar Pustaka */}
      <section className="border-t border-stone-200 pt-6">
        <h3 className="text-sm font-bold text-stone-900 mb-2 flex items-center gap-1.5">
          <BookMarked className="w-4 h-4 text-stone-600" />
          Sumber & Referensi Rujukan
        </h3>
        <ul className="list-disc list-inside text-sm text-stone-600 space-y-1">
          {article.references.map((ref, idx) => (
            <li key={idx}>{ref}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
