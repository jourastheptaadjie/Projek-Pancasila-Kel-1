import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row justify-between gap-6">
        <div className="max-w-md">
          <div className="flex items-center gap-2 text-white font-bold text-lg mb-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            JejakFakta Heritage
          </div>
          <p className="text-sm text-stone-400 leading-relaxed">
            Inisiatif literasi digital untuk memverifikasi misinformasi sejarah dan konten rekayasa AI secara etis, tanpa menghapus nilai keberagaman tradisi lisan dan memori lokal Nusantara.
          </p>
        </div>
        <div className="text-sm text-stone-400 space-y-1">
          <p className="text-stone-200 font-semibold">Prinsip Verifikasi</p>
          <p>• Berbasis Arsip & Sumber Primer</p>
          <p>• Menghormati Konteks Folklor Lokal</p>
          <p>• Transparansi Metode Penelusuran</p>
        </div>
      </div>
    </footer>
  );
}
