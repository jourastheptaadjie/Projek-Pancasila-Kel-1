import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, LogIn, X } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export default function AuthDialog() {
  const { isLoginOpen, closeLogin, user, isSupabaseConfigured, authError, signInWithGoogle } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const googleButtonRef = useRef(null);

  useEffect(() => {
    if (!isLoginOpen) return undefined;
    const previousFocus = document.activeElement;
    googleButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLogin();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [isLoginOpen, closeLogin]);

  if (!isLoginOpen) return null;

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    await signInWithGoogle();
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/55 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) closeLogin(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="login-title" aria-describedby="login-description" className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 bg-amber-100 px-2.5 py-1 rounded-full mb-3"><CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> Akun JejakFakta</span>
            <h2 id="login-title" className="text-xl font-bold text-stone-900">Masuk untuk dikenali</h2>
          </div>
          <button type="button" onClick={closeLogin} aria-label="Tutup dialog masuk" className="p-2 rounded-lg text-stone-600 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"><X className="w-5 h-5" aria-hidden="true" /></button>
        </div>
        <p id="login-description" className="mt-2 text-sm leading-relaxed text-stone-600">Gunakan akun Google. Login bersifat pilihan; Anda tetap dapat menggunakan Ruang Dialog secara anonim.</p>

        {user ? (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">Anda sudah masuk sebagai <strong>{user.user_metadata?.full_name || user.email}</strong>.</div>
        ) : isSupabaseConfigured ? (
          <button ref={googleButtonRef} type="button" onClick={handleGoogleSignIn} disabled={isSubmitting} className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-800 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-900 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2">
            <LogIn className="w-4 h-4" aria-hidden="true" /> {isSubmitting ? 'Menghubungkan ke Google…' : 'Lanjutkan dengan Google'}
          </button>
        ) : (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-amber-950">Konfigurasi Supabase diperlukan</p>
            <p className="text-xs leading-relaxed text-amber-950/80 mt-1">Tambahkan <code>VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_ANON_KEY</code> ke <code>.env.local</code>, lalu aktifkan Google di Supabase Auth.</p>
          </div>
        )}

        {authError && <p className="mt-3 text-sm text-rose-700" role="alert">{authError}</p>}
        <button type="button" onClick={closeLogin} className="mt-4 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700">Lanjut sebagai anonim</button>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-stone-500">Nama akun hanya ditampilkan bila Anda memilih memakai identitas akun. Draf dialog tetap pribadi sampai fitur kirim diaktifkan.</p>
      </section>
    </div>
  );
}