import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShieldCheck, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-amber-800 text-amber-50 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold text-stone-900 tracking-tight block leading-none">
              JejakFakta
            </span>
            <span className="text-[11px] font-medium text-amber-800 uppercase tracking-wider">
              Heritage & Digital Ethics
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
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

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-100"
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

      {/* Mobile Dropdown */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi mobile"
          className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1"
        >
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
