import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return undefined;
    }

    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setAuthError(error.message);
      setSession(data?.session || null);
      setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setIsLoading(false);
      if (nextSession) setIsLoginOpen(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const openLogin = useCallback(() => {
    setAuthError('');
    setIsLoginOpen(true);
  }, []);
  const closeLogin = useCallback(() => {
    setAuthError('');
    setIsLoginOpen(false);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (!supabase) {
      const message = 'Supabase belum dikonfigurasi. Isi URL proyek dan anon key di file .env.local.';
      setAuthError(message);
      return { error: new Error(message) };
    }

    setAuthError('');
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.href.split('#')[0] },
    });
    if (error) setAuthError(error.message);
    return { error };
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return { error: null };
    const { error } = await supabase.auth.signOut();
    if (error) setAuthError(error.message);
    return { error };
  }, []);

  const value = useMemo(() => ({
    session,
    user: session?.user || null,
    isLoading,
    isLoginOpen,
    authError,
    isSupabaseConfigured,
    openLogin,
    closeLogin,
    signInWithGoogle,
    signOut,
  }), [session, isLoading, isLoginOpen, authError, openLogin, closeLogin, signInWithGoogle, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth harus digunakan di dalam AuthProvider');
  return context;
}