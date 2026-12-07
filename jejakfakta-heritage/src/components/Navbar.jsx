import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Accessibility, ShieldCheck, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { session, openLogin, signOut } = useAuth();
  const user = session?.user;

  const displayName =
    user?.user_metadata?.full_name?.trim() ||
    user?.user_metadata?.name?.trim() ||
    user?.email?.split('@')[0] ||
    'Akun';

  const words = displayName.split(/\s+/);
  const firstInitial = Array.from(words[0])[0];
  const lastInitial =
    words.length > 1 ? Array.from(words[words.length - 1])[0] : '';
  const initials = (firstInitial + lastInitial).toLocaleUpperCase('id-ID');

  const [showAccessibility, setShowAccessibility] = useState(false);
  const [accessibility, setAccessibility] = useState(() => {
    const defaults = {
      largeText: false,
      highContrast: false,
      reduceMotion: false,
    };

    try {
      const saved = localStorage.getItem('jejakfakta-a11y');
      return { ...defaults, ...JSON.parse(saved || '{}') };
    } catch {
      return defaults;
    }
  });

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle('a11y-large-text', accessibility.largeText);
    root.classList.toggle('a11y-high-contrast', accessibility.highContrast);
    root.classList.toggle('a11y-reduce-motion', accessibility.reduceMotion);

    try {
      localStorage.setItem('jejakfakta-a11y', JSON.stringify(accessibility));
    } catch {
      // Pengaturan tetap berlaku jika browser membatasi penyimpanan lokal.
    }
  }, [accessibility]);

  const toggleAccessibility = (key) => {
    setAccessibility((current) => ({
      ...current,
      [key]: !current[key],
    }));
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
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-800 text-amber-50">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>

          <div>
            <span className="block font-bold leading-none tracking-tight text-stone-900">
              JejakFakta
            </span>
            <span className="mt-1 block whitespace-nowrap text-[10px] font-medium uppercase tracking-wider text-amber-800 sm:text-[11px]">
              Heritage &amp; Digital Ethics
            </span>
          </div>
        </Link>

        {/* Navigasi desktop */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-0.5 xl:flex 2xl:gap-1"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors 2xl:px-3 2xl:text-sm ${isActive
                  ? 'bg-amber-100 text-amber-950'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {/* Pengaturan aksesibilitas */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowAccessibility((open) => !open)}
              aria-expanded={showAccessibility}
              aria-controls="accessibility-panel"
              aria-label="Pengaturan aksesibilitas"
              className="rounded-lg p-2 text-stone-700 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              <Accessibility className="h-5 w-5" aria-hidden="true" />
            </button>

            {showAccessibility && (
              <section
                id="accessibility-panel"
                aria-label="Pengaturan aksesibilitas"
                className="absolute right-0 top-12 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-stone-200 bg-white p-4 shadow-xl"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-bold text-stone-900">
                      Aksesibilitas
                    </h2>
                    <p className="mt-0.5 text-xs text-stone-600">
                      Sesuaikan tampilan agar lebih nyaman dibaca.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAccessibility(false)}
                    className="rounded text-xs font-semibold text-stone-600 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    Tutup
                  </button>
                </div>

                <div className="space-y-2">
                  {[
                    ['largeText', 'Teks lebih besar'],
                    ['highContrast', 'Kontras tinggi'],
                    ['reduceMotion', 'Kurangi animasi'],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={accessibility[key]}
                      onClick={() => toggleAccessibility(key)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${accessibility[key]
                          ? 'border-amber-500 bg-amber-50 text-amber-950'
                          : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                        }`}
                    >
                      {label}
                      <span
                        aria-hidden="true"
                        className={`h-5 w-9 rounded-full p-0.5 transition-colors ${accessibility[key] ? 'bg-amber-800' : 'bg-stone-300'
                          }`}
                      >
                        <span
                          className={`block h-4 w-4 rounded-full bg-white transition-transform ${accessibility[key] ? 'translate-x-4' : ''
                            }`}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          <span
            className="hidden h-5 w-px bg-stone-200 sm:block"
            aria-hidden="true"
          />

          {/* Akun pengguna */}
          {user ? (
            <details
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  event.currentTarget.open = false;
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  event.currentTarget.open = false;
                  event.currentTarget.querySelector('summary').focus();
                }
              }}
            >
              <summary
                aria-label={`Menu akun ${displayName}`}
                title={displayName}
                className="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-full bg-[#0075d8] text-xs font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden"
              >
                {initials}
              </summary>

              <button
                type="button"
                onClick={signOut}
                className="absolute right-0 top-10 z-50 flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-md hover:bg-stone-50"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Keluar
              </button>
            </details>
          ) : (
            <button
              type="button"
              onClick={openLogin}
              className="whitespace-nowrap rounded-lg bg-amber-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 sm:text-sm"
            >
              Masuk
            </button>
          )}

          {/* Tombol navigasi seluler */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 xl:hidden"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Navigasi seluler */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="space-y-1 border-t border-stone-200 bg-white px-4 py-3 xl:hidden"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                  ? 'bg-amber-100 text-amber-950'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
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