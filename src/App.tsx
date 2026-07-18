/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Sun, Moon } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ProgrammesView from './components/ProgrammesView';
import AdmissionsView from './components/AdmissionsView';
import ContactView from './components/ContactView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('venite_theme');
    return (saved === 'dark' || saved === 'light') ? saved : 'light';
  });

  // Handle document class for selector-based dark mode
  useEffect(() => {
    localStorage.setItem('venite_theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Monitor scroll for Back-To-Top trigger
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle page transitions and auto-scroll to top
  const handlePageChange = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#030914] text-gray-800 dark:text-gray-100 flex flex-col justify-between font-sans selection:bg-brand-gold/30 transition-colors duration-300">
      
      {/* Sticky Header Navigation */}
      <Navbar currentPage={currentPage} onPageChange={handlePageChange} />

      {/* Main Page View with Fluid Framer Motion Transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {currentPage === 'home' && <HomeView onPageChange={handlePageChange} />}
            {currentPage === 'about' && <AboutView />}
            {currentPage === 'programmes' && <ProgrammesView onPageChange={handlePageChange} />}
            {currentPage === 'admissions' && <AdmissionsView />}
            {currentPage === 'contact' && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Branding & Modals */}
      <Footer onPageChange={handlePageChange} />

      {/* Unified Floating Bottom-Right Control Panel */}
      <div className="fixed bottom-6 right-6 flex flex-col items-center space-y-3 z-50">
        {/* Back To Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              onClick={handleScrollToTop}
              className="p-3 rounded-full bg-brand-blue border border-brand-gold text-white shadow-xl hover:bg-brand-blue-dark transition-all duration-300 cursor-pointer group"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-5 h-5 text-brand-gold group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Light / Dark Mode Capsule */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-1 rounded-full shadow-2xl transition-all duration-300"
        >
          <button 
            onClick={() => setTheme('light')}
            className={`p-2 rounded-full transition-all duration-300 cursor-pointer ${
              theme === 'light' 
                ? 'bg-brand-gold text-brand-blue shadow-md scale-105 font-bold' 
                : 'text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300'
            }`}
            title="Light Mode"
          >
            <Sun className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setTheme('dark')}
            className={`p-2 rounded-full transition-all duration-300 cursor-pointer ${
              theme === 'dark' 
                ? 'bg-brand-blue text-brand-gold shadow-md scale-105 font-bold border border-brand-gold/10' 
                : 'text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300'
            }`}
            title="Dark Mode"
          >
            <Moon className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}

