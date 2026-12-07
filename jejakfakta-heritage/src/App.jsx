import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import HomePage from './pages/HomePage';
import DirectoryPage from './pages/DirectoryPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import EducationPage from './pages/EducationPage';
import ReportPage from './pages/ReportPage';
import NotFoundPage from './pages/NotFoundPage';
import FavoritesPage from './pages/FavoritesPage';
import DialoguePage from './pages/DialoguePage';
import AuthDialog from './components/AuthDialog';
import { AuthProvider } from './auth/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <FavoritesProvider>
          <a href="#main-content" className="skip-link">Lewati ke konten utama</a>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 font-sans">
            <Navbar />
            <main id="main-content" tabIndex="-1" className="flex-1">
              <ErrorBoundary>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/direktori" element={<DirectoryPage />} />
                  <Route path="/klarifikasi/:slug" element={<ArticleDetailPage />} />
                  <Route path="/edukasi" element={<EducationPage />} />
                  <Route path="/lapor" element={<ReportPage />} />
                  <Route path="/favorit" element={<FavoritesPage />} />
                  <Route path="/dialog" element={<DialoguePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </ErrorBoundary>
            </main>
            <Footer />
          </div>
          <AuthDialog />
        </FavoritesProvider>
      </BrowserRouter>
    </AuthProvider>
  );
}