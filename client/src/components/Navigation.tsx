import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './LanguageContext';
import { t } from './translations';
import { ChevronDown } from 'lucide-react';
import { Link } from 'wouter';

export default function Navigation() {
  const { language, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: t('nav.about', language), href: '/about' },
    { id: 'tour', label: t('nav.tour', language), href: '/global-tour' },
    { id: 'solutions', label: t('nav.solutions', language), href: '/solutions' },
    { id: 'what', label: t('nav.what', language), href: '/building' },
    { id: 'governance', label: t('nav.governance', language), href: '/governance' },
    { id: 'participate', label: t('nav.participate', language), href: '/participation' }
  ];

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'zh', label: 'ZH' },
    { code: 'ja', label: 'JA' }
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0a0f1c]/95 backdrop-blur-sm border-b border-[#1e2738]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-white font-light text-lg tracking-wide hover:text-[#c9a962] transition-colors">
          AETHERLAND JAPAN
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-[#7a8599] hover:text-[#c9a962] transition-colors text-sm tracking-wide"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Language Selector */}
        <div className="relative group">
          <button className="flex items-center gap-2 text-[#7a8599] hover:text-[#c9a962] transition-colors text-sm tracking-wide">
            {language.toUpperCase()}
            <ChevronDown className="w-4 h-4" />
          </button>

          <div className="absolute right-0 mt-2 w-24 bg-[#0a0f1c] border border-[#1e2738] rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                  language === lang.code
                    ? 'text-[#c9a962] bg-[#1e2738]'
                    : 'text-[#7a8599] hover:text-[#c9a962] hover:bg-[#1e2738]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden flex flex-col gap-1.5 w-6 h-6 justify-center"
        >
          <span className={`h-0.5 w-full bg-[#c9a962] transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`h-0.5 w-full bg-[#c9a962] transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-full bg-[#c9a962] transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="lg:hidden bg-[#0a0f1c]/95 backdrop-blur-sm border-b border-[#1e2738] px-6 py-4"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-[#7a8599] hover:text-[#c9a962] transition-colors text-sm tracking-wide"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
