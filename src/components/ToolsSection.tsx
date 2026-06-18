'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

function getBtnClass(enabled: boolean, variant: 'red' | 'cyan'): string {
  const base = 'cyber-btn w-full text-center';
  if (!enabled) return `${base} border-white/10 text-white/20 cursor-not-allowed`;
  return `${base} cyber-btn-${variant}`;
}

function LoadingSpinner() {
  return (
    <span className="flex items-center justify-center gap-2">
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="inline-block"
      >
        ↻
      </motion.span>
      {'Menganalisis...'}
    </span>
  );
}

function SearchSpinner() {
  return (
    <span className="flex items-center justify-center gap-2">
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="inline-block"
      >
        ↻
      </motion.span>
      {'Searching...'}
    </span>
  );
}

function AIDetector() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<{ score: number; verdict: string; flags: string[] } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    setAnalyzing(true);

    setTimeout(() => {
      const slopKeywords = [
        'diamond hands', 'wagmi', 'ngmi', 'ser', 'fr fr', 'no cap', 'based',
        'alpha', '100x', 'gem', 'lfg', 'gm', 'gn', 'aping', 'hodl',
        'bullish', 'bearish', 'ape in'
      ];
      const lowerText = inputText.toLowerCase();

      const flags: string[] = [];
      let score = Math.floor(Math.random() * 30) + 20;

      slopKeywords.forEach((kw) => {
        if (lowerText.includes(kw)) {
          flags.push(`Detected: "${kw}"`);
          score += 8;
        }
      });

      if (inputText.includes('\u{1F9F5}') || inputText.toLowerCase().includes('thread')) {
        flags.push('Generic thread bait detected');
        score += 10;
      }
      if (inputText.split('.').length > 5 && inputText.length < 200) {
        flags.push('Short-paragraph listicle pattern');
        score += 8;
      }

      score = Math.min(score, 99);

      let verdict: string;
      if (score > 70) verdict = 'HIGH SLOP - Likely AI-generated or heavily templated';
      else if (score > 40) verdict = 'MEDIUM SLOP - Some red flags detected';
      else if (score > 20) verdict = 'LOW SLOP - Could be human, but suspicious';
      else verdict = 'PROBABLY HUMAN - Low slop indicators';

      if (flags.length === 0) {
        flags.push('No common slop patterns detected');
      }

      setResult({ score, verdict, flags });
      setAnalyzing(false);
    }, 1500);
  };

  const enabled = inputText.trim().length > 0;

  return (
    <div className="border border-white/5 bg-[#0D0D0D] p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-2 h-2 bg-[#FF0033] pulse-red" />
        <h3
          className="text-lg font-bold text-white"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          AI Detector
        </h3>
        <span
          className="text-[10px] text-white/20 font-mono ml-auto"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          v0.1 - satirical
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <label
            className="text-xs text-white/30 tracking-wider uppercase font-mono mb-2 block"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            Paste tweet / konten yang mau dicek:
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Contoh: 5 tips untuk menjadi alpha trader. Diamond hands always win ser. WAGMI."
            className="w-full h-32 bg-[#111] border border-white/10 p-4 text-sm text-white/80 placeholder-white/15 resize-none focus:outline-none focus:border-[#FF0033]/30 transition-colors font-mono"
            style={{ fontFamily: 'Space Mono, monospace' }}
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!enabled || analyzing}
          className={getBtnClass(enabled && !analyzing, 'red')}
        >
          {analyzing ? <LoadingSpinner/> : 'Analisis Slop Score'}
        </button>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-[#111] border border-white/5"
          >
            <div className="flex items-center gap-4 mb-4">
              <span
                className="text-xs text-white/30 font-mono w-20"
                style={{ fontFamily: 'Space Mono, monospace' }}
              >
                Slop Score:
              </span>
              <div className="flex-1 h-2 bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.score}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`h-full progress-glitch ${
                    result.score > 70
                      ? 'bg-[#FF0033]'
                      : result.score > 40
                      ? 'bg-yellow-500'
                      : 'bg-[#00F0FF]'
                  }`}
                />
              </div>
              <span
                className={`text-sm font-bold font-mono ${
                  result.score > 70
                    ? 'text-[#FF0033]'
                    : result.score > 40
                    ? 'text-yellow-500'
                    : 'text-[#00F0FF]'
                }`}
                style={{ fontFamily: 'Space Mono, monospace' }}
              >
                {result.score}%
              </span>
            </div>

            <p className="text-sm text-white/70 mb-3">{result.verdict}</p>

            <div className="space-y-1">
              {result.flags.map((flag, i) => (
                <p key={i} className="text-xs text-white/30 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
                  {'-> '} {flag}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function ReverseImageSearch() {
  const [url, setUrl] = useState('');
  const [searched, setSearched] = useState(false);
  const [searching, setSearching] = useState(false);

  const handleSearch = () => {
    if (!url.trim()) return;
    setSearching(true);
    setSearched(false);
    setTimeout(() => {
      setSearching(false);
      setSearched(true);
    }, 2000);
  };

  const enabled = url.trim().length > 0;

  return (
    <div className="border border-white/5 bg-[#0D0D0D] p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-2 h-2 bg-[#00F0FF] pulse-red"
          style={{ animationDelay: '0.5s' }}
        />
        <h3
          className="text-lg font-bold text-white"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Reverse Image Search
        </h3>
      </div>

      <div className="space-y-4">
        <div>
          <label
            className="text-xs text-white/30 tracking-wider uppercase font-mono mb-2 block"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            Paste URL gambar dari tweet:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://pbs.twimg.com/media/..."
              className="flex-1 bg-[#111] border border-white/10 px-4 py-3 text-sm text-white/80 placeholder-white/15 focus:outline-none focus:border-[#00F0FF]/30 transition-colors font-mono"
              style={{ fontFamily: 'Space Mono, monospace' }}
            />
          </div>
        </div>

        <button
          onClick={handleSearch}
          disabled={!enabled || searching}
          className={getBtnClass(enabled && !searching, 'cyan')}
        >
          {searching ? <SearchSpinner/> : 'Cek Asal Gambar'}
        </button>

        {searched && !searching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 p-4 bg-[#FF0033]/[0.05] border border-[#FF0033]/20"
          >
            <p className="text-sm text-[#FF0033] mb-2">WARNING: IMAGE FOUND IN 47 OTHER PLACES</p>
            <p className="text-xs text-white/30 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
              Google Lens: Match found on 12 stock photo sites
            </p>
            <p className="text-xs text-white/30 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
              TinEye: First seen 8 months ago, 340+ copies
            </p>
            <p className="text-xs text-white/30 font-mono mt-2" style={{ fontFamily: 'Space Mono, monospace' }}>
              Verdict: <span className="text-[#FF0033]">RECYCLED CONTENT</span>
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function ToolsSection() {
  return (
    <section id="tools" className="py-24 lg:py-32 relative bg-[#080808]">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="section-label block mb-4">{'// Deteksi Slop'}</span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Tools <span className="text-[#00F0FF]">Antibodi</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-xl text-lg">
            Cek dulu sebelum share. Jangan sampai kamu ikut menyebarkan slop.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <AIDetector />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ReverseImageSearch />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
