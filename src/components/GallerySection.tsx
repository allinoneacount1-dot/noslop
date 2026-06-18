'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface ComparisonItem {
  id: number;
  aiTitle: string;
  aiDesc: string;
  humanTitle: string;
  humanDesc: string;
  stamp?: boolean;
}

const comparisons: ComparisonItem[] = [
  {
    id: 1,
    aiTitle: '"5 Tips untuk Sukses"',
    aiDesc: 'Generic listicle dengan emoji 🔥💯✨. Copy-paste dari prompt "write inspiring quotes". Zero insight.',
    humanTitle: '"Gagal 3x Sebelum Akhirnya Bisa"',
    humanDesc: 'Cerita nyata yang messy, jujur, dan bikin merinding. Bukan quote dari database AI.',
    stamp: true,
  },
  {
    id: 2,
    aiTitle: '"OG Bitcoin Maximalist"',
    aiDesc: 'Profil dengan kata-kata "diamond hands" 💎🙌 tapi postingan isinya screenshot orang lain.',
    humanTitle: '"Saya Trader, Bukan Influencer"',
    humanDesc: 'Analisis chart real dengan risiko yang jelas. Kadang salah, tapi jujur soal loss.',
    stamp: true,
  },
  {
    id: 3,
    aiTitle: '"Crypto Alpha Leaks 🚀"',
    aiDesc: 'Akun bot yang re-post Pump.fun chart tapi caption-nya "this is the one ser".',
    humanTitle: '"DYOR: Riset Token Ini"',
    humanDesc: 'Breakdown tokenomics, team background, dan risiko. Bukan FOMO, tapi analisis.',
    stamp: true,
  },
  {
    id: 4,
    aiTitle: '"Motivational Quote Daily"',
    aiDesc: 'Quote generik dengan background AI-generated landscape. 100% bisa di-generate ulang dalam 5 detik.',
    humanTitle: '"Random Thought Pukul 3 Pagi"',
    humanDesc: 'Opini jujur yang nggak sempurna. Typo boleh ada. Yang penting asli dari kepala manusia.',
    stamp: true,
  },
];

function ComparisonCard({ item }: { item: ComparisonItem }) {
  const [activeSide, setActiveSide] = useState<'ai' | 'human'>('ai');

  return (
    <div className="border border-white/5 bg-[#111] overflow-hidden group">
      {/* Toggle */}
      <div className="flex border-b border-white/5">
        <button
          onClick={() => setActiveSide('ai')}
          className={`flex-1 py-3 px-4 text-xs tracking-[0.2em] uppercase font-mono transition-all duration-200 ${
            activeSide === 'ai'
              ? 'bg-[#FF0033]/10 text-[#FF0033] border-b-2 border-[#FF0033]'
              : 'text-white/30 hover:text-white/50'
          }`}
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          🤖 AI Slop
        </button>
        <button
          onClick={() => setActiveSide('human')}
          className={`flex-1 py-3 px-4 text-xs tracking-[0.2em] uppercase font-mono transition-all duration-200 ${
            activeSide === 'human'
              ? 'bg-[#00F0FF]/10 text-[#00F0FF] border-b-2 border-[#00F0FF]'
              : 'text-white/30 hover:text-white/50'
          }`}
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          🧑 Human
        </button>
      </div>

      {/* Content */}
      <div className="p-6 min-h-[200px] relative">
        {activeSide === 'ai' ? (
          <motion.div
            key="ai"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={item.stamp ? 'stamp-rejected' : ''}
          >
            <h4
              className="text-lg font-bold text-[#FF0033] mb-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {item.aiTitle}
            </h4>
            <p className="text-sm text-white/40 leading-relaxed">
              {item.aiDesc}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs text-[#FF0033]/60 font-mono">⚠ FLAGGED</span>
              <span className="text-xs text-white/20">•</span>
              <span className="text-xs text-white/20 font-mono">confidence: 94% AI</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="human"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h4
              className="text-lg font-bold text-[#00F0FF] mb-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {item.humanTitle}
            </h4>
            <p className="text-sm text-white/60 leading-relaxed">
              {item.humanDesc}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs text-[#00F0FF]/60 font-mono">✓ VERIFIED HUMAN</span>
              <span className="text-xs text-white/20">•</span>
              <span className="text-xs text-white/20 font-mono">soul detected</span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 lg:py-32 relative">
      {/* Section Header */}
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="section-label block mb-4">// Gallery Comparison</span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <span className="text-[#FF0033]">AI Slop</span>
            <span className="text-white/30 mx-3">vs</span>
            <span className="text-[#00F0FF]">Real Human</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-xl text-lg">
            Klik toggle buat bandingin. Yang mana yang bikin kamu scroll, dan yang mana yang bikin kamu berhenti?
          </p>
        </motion.div>

        {/* Comparison Grid — NOT uniform, bespoke layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {comparisons.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ComparisonCard item={item} />
            </motion.div>
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 border border-white/5 bg-[#111]">
            <span className="text-[#FF0033] text-lg">✕</span>
            <span className="text-sm text-white/40 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
              If you can't tell the difference, that's the problem.
            </span>
            <span className="text-[#00F0FF] text-lg">✕</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
