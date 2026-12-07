import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Send,
  CheckCircle,
  MessageSquarePlus,
  ShieldAlert,
  Trash2,
  Info,
} from 'lucide-react';
import {
  getSubmissions,
  addSubmission,
  deleteSubmission,
} from '../services/submissionService';
import { formatTanggalIndonesia } from '../utils/formatDate';

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const INPUT_CLASS =
  'w-full px-3.5 py-2 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/40 focus:border-amber-700';

export default function ReportPage() {
  const [mode, setMode] = useState('factcheck'); // 'factcheck' | 'folklore'
  const [queueFilter, setQueueFilter] = useState('all'); // 'all' | 'factcheck' | 'folklore'
  const [formData, setFormData] = useState({
    name: '',
    region: '',
    title: '',
    sourceUrl: '',
    description: ''
  });
  const [urlError, setUrlError] = useState('');
  const [submissions, setSubmissions] = useState(() => getSubmissions());
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const filteredSubmissions = useMemo(() => {
    if (queueFilter === 'all') return submissions;
    return submissions.filter((item) => item.type === queueFilter);
  }, [submissions, queueFilter]);

  const queueCounts = useMemo(() => {
    return submissions.reduce(
      (acc, item) => {
        acc.all += 1;
        if (item.type === 'factcheck') acc.factcheck += 1;
        if (item.type === 'folklore') acc.folklore += 1;
        return acc;
      },
      { all: 0, factcheck: 0, folklore: 0 }
    );
  }, [submissions]);

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setUrlError('');
    if (nextMode === 'folklore') {
      setFormData((prev) => ({ ...prev, sourceUrl: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = formData.title.trim();
    const trimmedDescription = formData.description.trim();
    const trimmedName = formData.name.trim();
    const trimmedRegion = formData.region.trim();
    const trimmedSourceUrl = mode === 'factcheck' ? formData.sourceUrl.trim() : '';

    if (!trimmedTitle || !trimmedDescription) return;

    if (mode === 'factcheck' && trimmedSourceUrl && !isValidHttpUrl(trimmedSourceUrl)) {
      setUrlError('Masukkan tautan yang valid dengan protokol http:// atau https://.');
      return;
    }

    setUrlError('');

    const updatedList = addSubmission({
      type: mode,
      name: trimmedName || 'Anonim',
      title: trimmedTitle,
      region: trimmedRegion || 'Nusantara',
      sourceUrl: trimmedSourceUrl,
      description: trimmedDescription,
    });

    setSubmissions(updatedList);
    setFormData({ name: '', region: '', title: '', sourceUrl: '', description: '' });

    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }
    setSubmittedNotice(true);
    noticeTimerRef.current = setTimeout(() => {
      setSubmittedNotice(false);
      noticeTimerRef.current = null;
    }, 4000);
  };

  const handleDeleteSubmission = (id) => {
    const updatedList = deleteSubmission(id);
    setSubmissions(updatedList);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Partisipasi Publik & Ruang Memori</h1>
        <p className="text-stone-600">
          Laporkan unggahan sejarah yang meragukan atau bagikan versi cerita rakyat dari daerah Anda untuk memperkaya arsip tradisi lisan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form Kiriman */}
        <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-stone-200 self-start">
          {/* Switcher Mode */}
          <div
            className="grid grid-cols-2 gap-2 p-1 bg-stone-100 rounded-xl mb-6"
            role="group"
            aria-label="Pilih jenis kiriman"
          >
            <button
              type="button"
              aria-pressed={mode === 'factcheck'}
              onClick={() => handleModeChange('factcheck')}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'factcheck' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-rose-600" aria-hidden="true" />
              Ajukan Cek Fakta
            </button>
            <button
              type="button"
              aria-pressed={mode === 'folklore'}
              onClick={() => handleModeChange('folklore')}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'folklore' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600'
              }`}
            >
              <MessageSquarePlus className="w-4 h-4 text-indigo-600" aria-hidden="true" />
              Bagikan Memori Lokal
            </button>
          </div>

          {submittedNotice && (
            <div
              role="status"
              aria-live="polite"
              className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              Terima kasih! Kiriman Anda berhasil masuk ke daftar antrean kurasi.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="report-name" className="block text-xs font-semibold text-stone-700 mb-1">
                  Nama Pengirim (Opsional)
                </label>
                <input
                  id="report-name"
                  type="text"
                  maxLength={80}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Anonim / Nama Anda"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="report-region" className="block text-xs font-semibold text-stone-700 mb-1">
                  Asal Daerah / Lokasi Situs
                </label>
                <input
                  id="report-region"
                  type="text"
                  maxLength={80}
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  placeholder="Contoh: Cirebon, Jawa Barat"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label htmlFor="report-title" className="block text-xs font-semibold text-stone-700 mb-1">
                {mode === 'factcheck' ? 'Judul / Klaim yang Ingin Diperiksa *' : 'Judul Cerita Rakyat / Tradisi *'}
              </label>
              <input
                id="report-title"
                type="text"
                required
                maxLength={150}
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder={
                  mode === 'factcheck'
                    ? 'Contoh: Foto penemuan prasasti emas di...'
                    : 'Contoh: Asal-usul nama Desa...'
                }
                className={INPUT_CLASS}
              />
            </div>

            {mode === 'factcheck' && (
              <div>
                <label htmlFor="report-source-url" className="block text-xs font-semibold text-stone-700 mb-1">
                  Tautan Unggahan / Sumber Klaim
                </label>
                <input
                  id="report-source-url"
                  type="url"
                  maxLength={300}
                  value={formData.sourceUrl}
                  onChange={(e) => {
                    setFormData({ ...formData, sourceUrl: e.target.value });
                    if (urlError) setUrlError('');
                  }}
                  aria-invalid={Boolean(urlError)}
                  aria-describedby={urlError ? 'report-source-url-error' : undefined}
                  placeholder="https://..."
                  className={`${INPUT_CLASS} ${urlError ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-500/30' : ''}`}
                />
                {urlError && (
                  <p id="report-source-url-error" role="alert" className="mt-1 text-xs text-rose-700">
                    {urlError}
                  </p>
                )}
              </div>
            )}

            <div>
              <label htmlFor="report-description" className="block text-xs font-semibold text-stone-700 mb-1">
                {mode === 'factcheck' ? 'Detail Klaim & Konteks *' : 'Narasi Cerita Rakyat Versi Lokal *'}
              </label>
              <textarea
                id="report-description"
                rows={4}
                required
                maxLength={1000}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Tuliskan detail informasi atau cerita secara lengkap..."
                className={INPUT_CLASS}
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {mode === 'factcheck' ? 'Kirim Laporan Verifikasi' : 'Kirim ke Arsip Memori Lokal'}
            </button>
          </form>
        </div>

        {/* Daftar Antrean Terbaru */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-stone-900">Antrean Kurasi Publik</h2>
            <div className="flex items-center gap-1" role="group" aria-label="Filter antrean kurasi">
              {[
                { key: 'all', label: `Semua (${queueCounts.all})` },
                { key: 'factcheck', label: `Cek Fakta (${queueCounts.factcheck})` },
                { key: 'folklore', label: `Memori Lokal (${queueCounts.folklore})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={queueFilter === tab.key}
                  onClick={() => setQueueFilter(tab.key)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                    queueFilter === tab.key
                      ? 'bg-amber-800 text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-stone-500 bg-stone-100 border border-stone-200 rounded-lg px-3 py-2 flex items-start gap-2 leading-relaxed">
            <Info className="w-3.5 h-3.5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Catatan: Antrean kiriman saat ini tersimpan secara lokal di perangkat browser Anda (simulasi prototipe) dan belum dikirim ke server pusat.
            </span>
          </p>

          {filteredSubmissions.length > 0 ? (
            filteredSubmissions.map((item) => {
              const formattedDate =
                item.createdAt && item.createdAt.length >= 10
                  ? formatTanggalIndonesia(item.createdAt.slice(0, 10))
                  : '';

              return (
                <div key={item.id} className="bg-white p-4 rounded-xl border border-stone-200">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        item.type === 'factcheck'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-indigo-100 text-indigo-800'
                      }`}
                    >
                      {item.type === 'factcheck' ? 'Cek Fakta' : 'Memori Lokal'}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-stone-500">{item.region}</span>
                      {!item.isDemo && (
                        <button
                          type="button"
                          onClick={() => handleDeleteSubmission(item.id)}
                          aria-label={`Hapus kiriman ${item.title}`}
                          title="Hapus kiriman Anda"
                          className="p-1 rounded-md text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-600/40"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-stone-900 mb-1.5">{item.title}</p>
                  {item.description && (
                    <p className="text-xs text-stone-600 line-clamp-2 mb-2 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
                    <span className="text-stone-500">
                      Pengirim: {item.name || 'Anonim'}
                      {formattedDate ? ` • ${formattedDate}` : ''}
                    </span>
                    <span className="text-amber-800 font-medium">Status: {item.status}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white p-6 rounded-xl border border-stone-200 text-center text-xs text-stone-500">
              Belum ada kiriman pada kategori antrean ini.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
