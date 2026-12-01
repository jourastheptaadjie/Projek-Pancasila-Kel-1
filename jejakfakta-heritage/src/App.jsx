import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DirectoryPage from './pages/DirectoryPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import EducationPage from './pages/EducationPage';
import ReportPage from './pages/ReportPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 font-sans">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/direktori" element={<DirectoryPage />} />
            <Route path="/klarifikasi/:slug" element={<ArticleDetailPage />} />
            <Route path="/edukasi" element={<EducationPage />} />
            <Route path="/lapor" element={<ReportPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
