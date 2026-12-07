import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Copy, HeartHandshake, MessageCircle, RotateCcw, UserRound } from 'lucide-react';
import { ARTICLES } from '../data/articles';

const PRINCIPLES = [
  { title: 'Dengarkan dengan hormat', text: 'Akui bahwa cerita dan pengalaman lokal bermakna bagi komunitas yang mewariskannya.' },
  { title: 'Pisahkan jenis keterangannya', text: 'Bedakan bukti sejarah, penafsiran, dan tradisi lisan tanpa merendahkan salah satunya.' },
  { title: 'Tanggapi gagasan, bukan orangnya', text: 'Ajukan pertanyaan dan rujukan dengan bahasa yang tenang, terbuka, dan tidak menghakimi.' },
];

export default function DialoguePage() {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('artikel');
  const [articleId, setArticleId] = useState(ARTICLES.some((item) => item.id === initialId) ? initialId : ARTICLES[0]?.id || '');
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState('');
  const [showLoginInfo, setShowLoginInfo] = useState(false);
  const article = useMemo(() => ARTICLES.find((item) => item.id === articleId), [articleId]);

  const copyDraft = async () => {
    if (!draft.trim()) return;
    const message = `Saya memahami cerita atau pandangan ini memiliki makna bagi sebagian orang. ${draft.trim()} Mari kita melihat sumber dan konteksnya bersama-sama dengan saling menghormati.`;
    try {
      await navigator.clipboard.writeText(message);
      setNotice('Draf tanggapan berhasil disalin.');
    } catch {
      setNotice('Browser belum mengizinkan penyalinan. Draf tetap bisa disalin secara manual.');
    }
  };

  const clearDraft = () => { setDraft(''); setNotice('Draf dikosongkan.'); };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <header className="max-w-3xl mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 text-indigo-900 px-3 py-1 text-xs font-semibold mb-3">
          <HeartHandshake className="w-4 h-4" aria-hidden="true" /> Pancasila dalam percakapan
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mb-3">Ruang Dialog Santun</h1>
        <p className="text-stone-600 leading-relaxed">Latih cara membahas klaim sejarah dan tradisi dengan menghormati martabat orang lain, menghargai keberagaman, dan tetap terbuka pada bukti.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <section className="lg:col-span-3 bg-white p-5 sm:p-6 rounded-2xl border border-stone-200">
          <div className="mb-6 rounded-xl border border-stone-200 bg-stone-50 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-stone-900">Pilih cara berpartisipasi</p>
                <p className="text-xs text-stone-600 mt-1">Anda bisa langsung lanjut secara anonim. Login tidak wajib untuk melihat atau menyusun draf.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-200 px-2.5 py-1 text-[11px] font-semibold text-stone-700">
                <UserRound className="w-3.5 h-3.5" aria-hidden="true" /> Anonim aktif
              </span>
            </div>
            <div className="mt-3 flex flex-col sm:flex-row gap-2">
              <div className="flex-1 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-3">
                <p className="text-sm font-semibold text-amber-950">Lanjut sebagai anonim</p>
                <p className="text-xs text-amber-900/80 mt-0.5">Nama Anda tidak dicantumkan pada draf.</p>
              </div>
              <button type="button" onClick={() => setShowLoginInfo((value) => !value)} aria-expanded={showLoginInfo} className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-600/40">
                <BadgeCheck className="w-4 h-4 text-amber-800" aria-hidden="true" /> Masuk
              </button>
            </div>
            {showLoginInfo && <div className="mt-3 rounded-lg border border-indigo-200 bg-indigo-50 p-3.5" role="status">
              <p className="text-sm font-semibold text-indigo-950">Login belum tersedia</p>
              <p className="text-xs leading-relaxed text-indigo-950/80 mt-1">Akun belum terhubung ke layanan autentikasi. Anda tetap bisa memakai latihan ini secara anonim; draf tidak dikirim dan tidak menampilkan identitas.</p>
              <button type="button" onClick={() => setShowLoginInfo(false)} className="mt-2 text-xs font-semibold text-indigo-900 underline underline-offset-2">Tutup</button>
            </div>}
          </div>
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle className="w-5 h-5 text-amber-800" aria-hidden="true" />
            <h2 className="text-lg font-bold text-stone-900">Latihan menanggapi perbedaan</h2>
          </div>
          <label htmlFor="dialogue-article" className="block text-sm font-semibold text-stone-700 mb-1.5">Pilih topik telaah</label>
          <select id="dialogue-article" value={articleId} onChange={(event) => { setArticleId(event.target.value); setNotice(''); }} className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/40">
            {ARTICLES.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>

          {article && <div className="mt-4 p-4 bg-stone-50 border border-stone-200 rounded-xl">
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500 mb-1">Klaim atau narasi</p>
            <p className="text-sm text-stone-800 leading-relaxed">{article.claimSource}</p>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500 mt-4 mb-1">Ringkasan telaah</p>
            <p className="text-sm text-stone-700 leading-relaxed">{article.summary}</p>
            <Link to={`/klarifikasi/${article.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline mt-3">Baca telaah lengkap <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" /></Link>
          </div>}

          <label htmlFor="dialogue-draft" className="block text-sm font-semibold text-stone-700 mt-5 mb-1.5">Apa tanggapanmu? (draf pribadi)</label>
          <textarea id="dialogue-draft" rows={4} maxLength={600} value={draft} onChange={(event) => { setDraft(event.target.value); setNotice(''); }} placeholder="Tuliskan pertanyaan atau tanggapan dengan bahasa yang menghormati pihak lain..." className="w-full px-3.5 py-3 rounded-lg border border-stone-300 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-600/40" />
          <div className="flex flex-wrap items-center justify-between gap-3 mt-2">
            <span className="text-xs text-stone-500">{draft.length}/600 karakter · tersimpan hanya selama halaman ini dibuka</span>
            <div className="flex gap-2">
              <button type="button" onClick={clearDraft} disabled={!draft} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-50"><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Bersihkan</button>
              <button type="button" onClick={copyDraft} disabled={!draft.trim()} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-800 text-white text-xs font-semibold hover:bg-amber-900 disabled:opacity-50"><Copy className="w-3.5 h-3.5" aria-hidden="true" /> Salin tanggapan</button>
            </div>
          </div>
          {notice && <p className="text-xs text-emerald-800 mt-3" role="status">{notice}</p>}
          <p className="mt-4 text-xs text-stone-500 bg-amber-50 border border-amber-100 rounded-lg p-3">Latihan ini tidak mengirim atau menerbitkan tanggapan. Draf tetap berada di perangkat Anda.</p>
        </section>

        <aside className="lg:col-span-2 space-y-4">
          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5">
            <h2 className="font-bold text-indigo-950 mb-4">Pegangan dialog</h2>
            <ol className="space-y-4">
              {PRINCIPLES.map((principle, index) => <li key={principle.title} className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-white text-indigo-900 text-xs font-bold flex items-center justify-center shrink-0">{index + 1}</span>
                <div><h3 className="text-sm font-semibold text-indigo-950">{principle.title}</h3><p className="text-xs leading-relaxed text-indigo-950/80 mt-0.5">{principle.text}</p></div>
              </li>)}
            </ol>
          </div>
          <div className="bg-white border border-stone-200 rounded-2xl p-5">
            <h2 className="font-bold text-stone-900 mb-2">Nilai Pancasila</h2>
            <p className="text-sm text-stone-600 leading-relaxed">Latihan ini mengajak kita menerapkan kemanusiaan yang adil dan beradab, persatuan dalam keberagaman, serta musyawarah untuk mencapai pemahaman bersama.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
