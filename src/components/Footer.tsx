'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#060606]">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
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
              <span>✓</span>
              Built by Humans, Not Prompt
            </div>
          </div>

          {/* Links */}
          <div>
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

          {/* Community */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-white/20 font-mono mb-6" style={{ fontFamily: 'Space Mono, monospace' }}>
              Community
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Twitter / X', href: 'https://twitter.com', external: true },
                { label: 'Discord', href: '#', external: true },
                { label: 'GitHub', href: 'https://github.com', external: true },
                { label: 'Report Slop', href: 'https://twitter.com/intent/tweet?text=Stop%20Feeding%20the%20Slop%20Machine%20%E2%80%A2%20%23NoSlop', external: true },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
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
            © 2025 NoSlop. No AI was harmed in the making of this website.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-white/10 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
              Made with ☕ and rage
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
