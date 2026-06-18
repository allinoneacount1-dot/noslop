'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2 group"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            const fn = (window as unknown as Record<string, unknown>).__slopLogoClick;
            if (typeof fn === 'function') fn();
          }}
        >
          <div className="w-8 h-8 border-2 border-[#FF0033] flex items-center justify-center rotate-45 group-hover:rotate-0 transition-transform duration-300">
            <span className="text-[#FF0033] font-bold text-sm -rotate-45 group-hover:rotate-0 transition-transform duration-300 font-mono">
              N
            </span>
          </div>
          <span
            className="text-lg font-bold tracking-[0.2em] uppercase font-mono"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            No<span className="text-[#FF0033]">Slop</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Gallery', 'Leaderboard', 'Manifesto', 'Tools'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs tracking-[0.2em] uppercase text-white/50 hover:text-[#00F0FF] transition-colors duration-200 font-mono"
              style={{ fontFamily: 'Space Mono, monospace' }}
            >
              {item}
            </a>
          ))}
          <a
            href="#tools"
            className="cyber-btn cyber-btn-red text-xs"
          >
            Deteksi Slop
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-[#0A0A0A]/98 backdrop-blur-sm border-t border-white/5 px-6 py-8 flex flex-col gap-6"
        >
          {['Gallery', 'Leaderboard', 'Manifesto', 'Tools'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[0.2em] uppercase text-white/60 hover:text-[#00F0FF] transition-colors font-mono"
              style={{ fontFamily: 'Space Mono, monospace' }}
            >
              {item}
            </a>
          ))}
          <a
            href="#tools"
            onClick={() => setMenuOpen(false)}
            className="cyber-btn cyber-btn-red text-xs text-center"
          >
            Deteksi Slop
          </a>
        </motion.div>
      )}
    </nav>
  );
}
