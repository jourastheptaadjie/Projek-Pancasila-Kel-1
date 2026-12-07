import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Accessibility, ShieldCheck, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { session, openLogin, signOut } = useAuth();
  const user = session?.user;
  const displayName = user?.user_metadata?.full_name || user?.email || 'Akun';
  const [showAccessibility, setShowAccessibility] = useState(false);
  const [accessibility, setAccessibility] = useState(() => {
    try {
      return { largeText: false, highContrast: false, reduceMotion: false, ...JSON.parse(localStorage.getItem('jejakfakta-a11y') || '{}') };
    } catch {
      return { largeText: false, highContrast: false, reduceMotion: false };
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-large-text', accessibility.largeText);
    root.classList.toggle('a11y-high-contrast', accessibility.highContrast);
    root.classList.toggle('a11y-reduce-motion', accessibility.reduceMotion);
    try { localStorage.setItem('jejakfakta-a11y', JSON.stringify(accessibility)); } catch { /* Preference storage is optional */ }
  }, [accessibility]);

  const toggleAccessibility = (key) => {
    setAccessibility((current) => ({ ...current, [key]: !current[key] }));
  };

  const navItems = [
    { to: '/', label: 'Beranda' },
    { to: '/direktori', label: 'Direktori Cek Fakta' },
    { to: '/edukasi', label: 'Panduan & Glosarium' },
    { to: '/lapor', label: 'Lapor & Memori Lokal' },
    { to: '/favorit', label: 'Favorit' },
    { to: '/dialog', label: 'Ruang Dialog' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-stone-50/95 backdrop-blur border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 shrink-0 rounded-lg bg-amber-800 text-amber-50 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold text-stone-900 tracking-tight block leading-none">
              JejakFakta
            </span>
            <span className="block mt-1 text-[10px] sm:text-[11px] font-medium text-amber-800 uppercase tracking-wider whitespace-nowrap">
              Heritage & Digital Ethics
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-2.5 2xl:px-3 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-amber-100 text-amber-950'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="relative">
            <button type="button" onClick={() => setShowAccessibility((open) => !open)} aria-expanded={showAccessibility} aria-controls="accessibility-panel" aria-label="Pengaturan aksesibilitas" className="p-2 rounded-lg text-stone-700 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700">
              <Accessibility className="w-5 h-5" aria-hidden="true" />
            </button>
            {showAccessibility && <section id="accessibility-panel" aria-label="Pengaturan aksesibilitas" className="absolute right-0 top-12 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-stone-200 bg-white p-4 shadow-xl">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div><h2 className="text-sm font-bold text-stone-900">Aksesibilitas</h2><p className="text-xs text-stone-600 mt-0.5">Sesuaikan tampilan agar lebih nyaman dibaca.</p></div>
                <button type="button" onClick={() => setShowAccessibility(false)} className="text-xs font-semibold text-stone-600 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 rounded">Tutup</button>
              </div>
              <div className="space-y-2">
                {[
                  ['largeText', 'Teks lebih besar'],
                  ['highContrast', 'Kontras tinggi'],
                  ['reduceMotion', 'Kurangi animasi'],
                ].map(([key, label]) => <button key={key} type="button" aria-pressed={accessibility[key]} onClick={() => toggleAccessibility(key)} className={`w-full flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${accessibility[key] ? 'border-amber-500 bg-amber-50 text-amber-950' : 'border-stone-200 text-stone-700 hover:bg-stone-50'}`}>
                  {label}<span aria-hidden="true" className={`w-9 h-5 rounded-full p-0.5 transition-colors ${accessibility[key] ? 'bg-amber-800' : 'bg-stone-300'}`}><span className={`block w-4 h-4 rounded-full bg-white transition-transform ${accessibility[key] ? 'translate-x-4' : ''}`} /></span>
                </button>)}
              </div>
            </section>}
          </div>

          <span className="hidden sm:block h-5 w-px bg-stone-200" aria-hidden="true" />

          {user ? (
            <>
              <span className="hidden xl:inline-block max-w-[8.5rem] 2xl:max-w-[11rem] truncate rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700" title={displayName}>{displayName}</span>
              <button type="button" onClick={signOut} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs sm:text-sm font-semibold text-stone-700 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700">
                <LogOut className="w-4 h-4" aria-hidden="true" /><span className="hidden sm:inline">Keluar</span>
              </button>
            </>
          ) : (
            <button type="button" onClick={openLogin} className="whitespace-nowrap rounded-lg bg-amber-800 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-amber-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2">Masuk</button>
          )}

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-100"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi mobile"
          className="xl:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1"
        >
          {user && (
            <div className="px-3 py-2 mb-1 text-xs font-medium text-stone-600 border-b border-stone-100 truncate">
              Masuk sebagai <span className="font-semibold text-stone-900">{displayName}</span>
            </div>
          )}
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-amber-100 text-amber-950'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
