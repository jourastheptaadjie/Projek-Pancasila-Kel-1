import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'jejakfakta-favorites-v1';
const FavoritesContext = createContext(null);

function readFavorites() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(readFavorites);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds)); } catch { /* Storage may be unavailable */ }
  }, [favoriteIds]);

  useEffect(() => {
    const sync = (event) => {
      if (event.key === STORAGE_KEY) setFavoriteIds(readFavorites());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }, []);
  const value = useMemo(() => ({ favoriteIds, toggleFavorite, isFavorite: (id) => favoriteIds.includes(id) }), [favoriteIds, toggleFavorite]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites harus digunakan di dalam FavoritesProvider');
  return context;
}
