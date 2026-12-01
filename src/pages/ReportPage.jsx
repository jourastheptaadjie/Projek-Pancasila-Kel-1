import React, { useState } from 'react';
import { Send, CheckCircle, MessageSquarePlus, ShieldAlert } from 'lucide-react';

export default function ReportPage() {
  const [mode, setMode] = useState('factcheck'); // 'factcheck' | 'folklore'
  const [formData, setFormData] = useState({
    name: '',
    region: '',
    title: '',
    sourceUrl: '',
    description: ''
  });
  const [submissions, setSubmissions] = useState([
    {
      id: 1,
      type: 'factcheck',
      title: 'Klaim video penemuan harta karun kerajaan di dasar Sungai Musi',
      region: 'Sumatera Selatan',
      status: 'Dalam Penelusuran Tim'
    },
    {
      id: 2,
      type: 'folklore',
      title: 'Versi lisan asal-usul tradisi Nyadran di lereng Merbabu',
      region: 'Jawa Tengah',
      status: 'Terarsipkan di Ruang Memori'
    }
  ]);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) return;

    const newEntry = {
      id: Date.now(),
      type: mode,
      title: formData.title,
      region: formData.region || 'Nusantara',
      status: mode === 'factcheck' ? 'Menunggu Verifikasi' : 'Menunggu Kurasi Arsip'
    };

    setSubmissions([newEntry, ...submissions]);
    setFormData({ name: '', region: '', title: '', sourceUrl: '', description: '' });
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4000);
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
        <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-stone-200">
          {/* Switcher Mode */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-stone-100 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => setMode('factcheck')}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'factcheck' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              Ajukan Cek Fakta
            </button>
            <button
              type="button"
              onClick={() => setMode('folklore')}
              className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'folklore' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600'
              }`}
            >
              <MessageSquarePlus className="w-4 h-4 text-indigo-600" />
              Bagikan Memori Lokal
            </button>
          </div>

          {submittedNotice && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />
              Terima kasih! Kiriman Anda berhasil masuk ke daftar antrean kurasi.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nama Pengirim (Opsional)
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Anonim / Nama Anda"
                  className="w-full px-3.5 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Asal Daerah / Lokasi Situs
                </label>
                <input
                  type="text"
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  placeholder="Contoh: Cirebon, Jawa Barat"
                  className="w-full px-3.5 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                {mode === 'factcheck' ? 'Judul / Klaim yang Ingin Diperiksa *' : 'Judul Cerita Rakyat / Tradisi *'}
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder={
                  mode === 'factcheck'
                    ? 'Contoh: Foto penemuan prasasti emas di...'
                    : 'Contoh: Asal-usul nama Desa...'
                }
                className="w-full px-3.5 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>

            {mode === 'factcheck' && (
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Tautan Unggahan / Sumber Klaim
                </label>
                <input
                  type="url"
                  value={formData.sourceUrl}
                  onChange={(e) => setFormData({ ...formData, sourceUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2 rounded-lg border border-stone-300 text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                {mode === 'factcheck' ? 'Detail Klaim & Konteks *' : 'Narasi Cerita Rakyat Versi Lokal *'}
              </label>
              <textarea
                rows={4}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Tuliskan detail informasi atau cerita secara lengkap..."
                className="w-full px-3.5 py-2 rounded-lg border border-stone-300 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" />
              {mode === 'factcheck' ? 'Kirim Laporan Verifikasi' : 'Kirim ke Arsip Memori Lokal'}
            </button>
          </form>
        </div>

        {/* Daftar Antrean Terbaru */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-stone-900">Antrean Kurasi Publik</h2>
          {submissions.map((item) => (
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
                <span className="text-xs text-stone-500">{item.region}</span>
              </div>
              <p className="text-sm font-semibold text-stone-900 mb-2">{item.title}</p>
              <p className="text-xs text-amber-800 font-medium">Status: {item.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
