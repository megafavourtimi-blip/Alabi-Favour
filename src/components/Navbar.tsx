import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'programmes', label: 'Programmes' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white dark:bg-slate-950 shadow-md py-3 border-b border-gray-100 dark:border-slate-800'
          : 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md py-4 md:bg-transparent md:backdrop-blur-none md:text-white dark:text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo & Brand */}
          <button
            onClick={() => {
              onPageChange('home');
              setIsOpen(false);
            }}
            className="flex items-center space-x-3 group cursor-pointer text-left"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-gold bg-white flex items-center justify-center shadow-md">
              <img
                src="/src/assets/images/venite_logo_1784391157170.jpg"
                alt="Venite University Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span
                className={`block text-xl font-bold tracking-tight font-display ${
                  isScrolled ? 'text-brand-blue dark:text-white' : 'text-brand-blue md:text-white dark:text-white'
                }`}
              >
                VENITE
              </span>
              <span
                className={`block text-xs font-semibold tracking-wider uppercase -mt-1 font-display ${
                  isScrolled ? 'text-brand-gold' : 'text-brand-gold md:text-brand-gold-light dark:text-brand-gold-light'
                }`}
              >
                UNIVERSITY
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1 lg:space-x-4 items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`relative px-3 py-2 font-display text-sm font-semibold transition-colors duration-200 hover:text-brand-gold cursor-pointer ${
                  currentPage === item.id
                    ? isScrolled
                      ? 'text-brand-blue dark:text-brand-gold'
                      : 'text-brand-blue md:text-white dark:text-brand-gold'
                    : isScrolled
                    ? 'text-gray-600 dark:text-gray-300'
                    : 'text-gray-700 md:text-gray-100 dark:text-gray-300'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-gold rounded-full" />
                )}
              </button>
            ))}

            <button
              onClick={() => onPageChange('admissions')}
              className="ml-4 px-5 py-2.5 rounded-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-bold font-display text-sm transition-all duration-300 shadow-md hover:shadow-lg pulse-button-ring flex items-center space-x-2 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply Now</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md focus:outline-none cursor-pointer ${
                isScrolled ? 'text-brand-blue dark:text-white' : 'text-brand-blue dark:text-white'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 shadow-lg border-t border-gray-100 dark:border-slate-850 absolute w-full top-full left-0 py-4 px-6 animate-fade-in">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onPageChange(item.id);
                  setIsOpen(false);
                }}
                className={`text-left px-4 py-3 rounded-lg font-display font-semibold text-base transition-colors duration-150 ${
                  currentPage === item.id
                    ? 'bg-brand-blue/10 dark:bg-brand-blue/35 text-brand-blue dark:text-brand-gold border-l-4 border-brand-gold'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onPageChange('admissions');
                setIsOpen(false);
              }}
              className="w-full text-center px-5 py-3.5 mt-2 rounded-xl bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-bold font-display text-base transition-all duration-300 shadow-md flex items-center justify-center space-x-2 cursor-pointer"
            >
              <GraduationCap className="w-5 h-5" />
              <span>Apply Now</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
