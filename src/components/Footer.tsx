'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#060606]">
      {/* Ticker-style top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#FF0033]/30 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand — takes 5 cols */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 border-2 border-[#FF0033] flex items-center justify-center rotate-45">
                <span className="text-[#FF0033] font-bold text-sm -rotate-45 font-mono">N</span>
              </div>
              <span className="text-lg font-bold tracking-[0.2em] uppercase font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
                No<span className="text-[#FF0033]">Slop</span>
              </span>
            </div>
            <p className="text-sm text-white/30 max-w-sm leading-relaxed mb-6">
              Komunitas yang percaya internet seharusnya dibuat oleh manusia, untuk manusia.
              Kami nggak anti-teknologi. Kami anti-konten sampah.
            </p>
            <div className="human-badge">
              <span>o</span>
              Built by Humans, Not Prompt
            </div>
          </div>

          {/* Navigate — 3 cols */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h4 className="text-xs tracking-[0.3em] uppercase text-white/20 font-mono mb-6" style={{ fontFamily: 'Space Mono, monospace' }}>
              Navigate
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Gallery', href: '#gallery' },
                { label: 'Leaderboard', href: '#leaderboard' },
                { label: 'Manifesto', href: '#manifesto' },
                { label: 'Tools', href: '#tools' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-[#00F0FF] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community — 3 cols */}
          <div className="lg:col-span-3">
            <h4 className="text-xs tracking-[0.3em] uppercase text-white/20 font-mono mb-6" style={{ fontFamily: 'Space Mono, monospace' }}>
              Community
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Twitter / X', href: 'https://twitter.com' },
                { label: 'Discord', href: '#' },
                { label: 'GitHub', href: 'https://github.com' },
                { label: 'Report Slop', href: 'https://twitter.com/intent/tweet?text=Stop%20Feeding%20the%20Slop%20Machine%20-%20%23NoSlop' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/40 hover:text-[#00F0FF] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/15 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
            (c) 2025 NoSlop. Zero AI slop was generated in the making of this site.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-white/10 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
              Made with caffeine and existential dread
            </span>
            <div className="w-1 h-1 bg-[#FF0033] rounded-full pulse-red" />
            <span className="text-xs text-white/10 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
              v1.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
