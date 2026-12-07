import React, { useState } from 'react';
import { Eye, Bot, FileSearch, BookOpen } from 'lucide-react';
import { GLOSSARY_ITEMS } from '../data/glossary';
import HeritageQuiz from '../components/HeritageQuiz';

export default function EducationPage() {
  const [activeTerm, setActiveTerm] = useState(0);

  const aiTips = [
    {
      icon: Eye,
      title: 'Periksa Anomali Anatomi & Detail Tekstur',
      desc: 'Foto sejarah buatan AI sering memunculkan kejanggalan pada jumlah jari, lipatan kain pakaian adat yang tidak wajar, atau ornamen ukiran candi yang melebur.'
    },
    {
      icon: FileSearch,
      title: 'Cek Anakronisme Sejarah',
      desc: 'Perhatikan tahun klaim dengan teknologi pada masanya. Misalnya, klaim "foto asli abad ke-14" dipastikan palsu karena kamera baru ditemukan pada abad ke-19.'
    },
    {
      icon: Bot,
      title: 'Telusuri Sumber Primer & Kredibilitas Akun',
      desc: 'Gunakan pencarian gambar terbalik (Reverse Image Search). Arsip foto Nusantara asli umumnya tersimpan di koleksi KITLV Leiden, ANRI, atau Tropenmuseum dengan nomor katalog jelas.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Panduan Literasi Digital & Budaya</h1>
        <p className="text-stone-600">
          Bekal praktis mengenali rekayasa visual AI serta memahami ragam istilah dalam kajian sejarah dan tradisi lisan.
        </p>
      </div>

      {/* Bagian 1: Ciri Konten AI */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-stone-900 mb-4">
          3 Langkah Mengenali Foto Sejarah Rekayasa AI
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aiTips.map((tip, idx) => {
            const Icon = tip.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-stone-900 mb-2">{tip.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{tip.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bagian 2: Glosarium Interaktif */}
      <section className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 mb-14">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-amber-800" aria-hidden="true" />
          <h2 className="text-xl font-bold text-stone-900">Glosarium Sejarah & Tradisi Lisan</h2>
        </div>
        <p className="text-sm text-stone-600 mb-6">
          Pilih istilah di bawah ini untuk membedakan konsep fakta historis dan warisan cerita rakyat agar tidak salah melabeli informasi:
        </p>

        <div
          className="flex flex-wrap gap-2 mb-6"
          role="tablist"
          aria-label="Daftar istilah glosarium"
        >
          {GLOSSARY_ITEMS.map((item, idx) => (
            <button
              key={item.term}
              type="button"
              role="tab"
              id={`glossary-tab-${idx}`}
              aria-selected={activeTerm === idx}
              aria-controls={`glossary-panel-${idx}`}
              onClick={() => setActiveTerm(idx)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTerm === idx
                  ? 'bg-amber-800 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {item.term}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`glossary-panel-${activeTerm}`}
          aria-labelledby={`glossary-tab-${activeTerm}`}
          className="p-5 rounded-xl bg-amber-50/70 border border-amber-200"
        >
          <h3 className="font-bold text-lg text-stone-900 mb-1">
            {GLOSSARY_ITEMS[activeTerm].term}
          </h3>
          <p className="text-stone-700 leading-relaxed">
            {GLOSSARY_ITEMS[activeTerm].definition}
          </p>
        </div>
      </section>

      {/* Bagian 3: Mini Kuis Interaktif */}
      <section aria-labelledby="quiz-section-heading">
        <div className="mb-4">
          <h2 id="quiz-section-heading" className="text-xl font-bold text-stone-900 mb-1">
            Uji Kepekaan: Fakta, Memori Lokal, Hoaks, atau AI?
          </h2>
          <p className="text-sm text-stone-600">
            Latih kemampuan Anda memilah klaim sejarah viral dan menghormati tradisi lisan melalui 6 studi kasus singkat Nusantara.
          </p>
        </div>
        <HeritageQuiz />
      </section>
    </div>
  );
}
