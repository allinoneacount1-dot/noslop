'use client';

import { motion } from 'framer-motion';

interface SlopAccount {
  rank: number;
  handle: string;
  slopScore: number;
  posts: number;
  followers: string;
  offense: string;
  trend: 'up' | 'down' | 'stable';
}

const slopAccounts: SlopAccount[] = [
  {
    rank: 1,
    handle: '@gpt_journalist',
    slopScore: 98,
    posts: 1247,
    followers: '2.3M',
    offense: 'Screenshot news + "thoughts?"',
    trend: 'up',
  },
  {
    rank: 2,
    handle: '@ai_alpha_hunter',
    slopScore: 95,
    posts: 891,
    followers: '890K',
    offense: '"This is the next 100x" + chart',
    trend: 'up',
  },
  {
    rank: 3,
    handle: '@crypto_wisdom_bot',
    slopScore: 92,
    posts: 2103,
    followers: '1.1M',
    offense: 'Warren Buffett fake quotes',
    trend: 'stable',
  },
  {
    rank: 4,
    handle: '@slop_daily_',
    slopScore: 89,
    posts: 567,
    followers: '445K',
    offense: 'Repost + "thread 🧵" clickbait',
    trend: 'down',
  },
  {
    rank: 5,
    handle: '@prompt_goes_brrr',
    slopScore: 87,
    posts: 734,
    followers: '312K',
    offense: 'AI art + "what do you think?"',
    trend: 'up',
  },
  {
    rank: 6,
    handle: '@motivation_pls',
    slopScore: 84,
    posts: 1891,
    followers: '678K',
    offense: 'Daily quotes dari ChatGPT',
    trend: 'stable',
  },
  {
    rank: 7,
    handle: '@gm_gn_wagmi',
    slopScore: 81,
    posts: 445,
    followers: '234K',
    offense: '"gm" 24/7, original thought: 0',
    trend: 'down',
  },
  {
    rank: 8,
    handle: '@tech_bro_lp',
    slopScore: 78,
    posts: 112,
    followers: '89K',
    offense: 'Product hunt spam + AI summary',
    trend: 'stable',
  },
];

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'stable' }) {
  if (trend === 'up') return <span className="text-[#FF0033]">▲</span>;
  if (trend === 'down') return <span className="text-[#00F0FF]">▼</span>;
  return <span className="text-white/20">▬</span>;
}

export default function LeaderboardSection() {
  return (
    <section id="leaderboard" className="py-24 lg:py-32 relative bg-[#080808]">
      {/* Ticker Tape */}
      <div className="absolute top-0 left-0 w-full overflow-hidden border-b border-white/5 py-2 bg-[#0A0A0A]">
        <div className="ticker-tape whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="mx-8 text-xs text-white/20 font-mono tracking-wider uppercase">
              🚨 WANTED: GPTJournalist • ai_alpha_hunter • crypto_wisdom_bot • slop_daily_ • prompt_goes_brrr • motivation_pls • gm_gn_wagmi • tech_bro_lp •
              🚨 SLOP SCORE RISING • HUMANITY AT RISK •
              {'\u00A0'.repeat(4)}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="section-label block mb-4">// Most Wanted</span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Slop <span className="text-[#FF0033]">Leaderboard</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-xl text-lg">
            Akun-akun yang paling banyak mencemari timeline kamu. Daftar ini diperbarui setiap jam.
          </p>
        </motion.div>

        {/* Table — NOT a standard grid, bespoke layout */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-4 px-4 text-left text-xs tracking-[0.3em] uppercase text-white/20 font-mono w-16" style={{ fontFamily: 'Space Mono, monospace' }}>
                  #
                </th>
                <th className="py-4 px-4 text-left text-xs tracking-[0.3em] uppercase text-white/20 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Handle
                </th>
                <th className="py-4 px-4 text-left text-xs tracking-[0.3em] uppercase text-white/20 font-mono hidden sm:table-cell" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Slop Score
                </th>
                <th className="py-4 px-4 text-left text-xs tracking-[0.3em] uppercase text-white/20 font-mono hidden md:table-cell" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Posts
                </th>
                <th className="py-4 px-4 text-left text-xs tracking-[0.3em] uppercase text-white/20 font-mono hidden lg:table-cell" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Followers
                </th>
                <th className="py-4 px-4 text-left text-xs tracking-[0.3em] uppercase text-white/20 font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Primary Offense
                </th>
                <th className="py-4 px-4 text-center text-xs tracking-[0.3em] uppercase text-white/20 font-mono w-16" style={{ fontFamily: 'Space Mono, monospace' }}>
                  Trend
                </th>
              </tr>
            </thead>
            <tbody>
              {slopAccounts.map((account, i) => (
                <motion.tr
                  key={account.handle}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`border-b border-white/5 hover:bg-white/[0.02] transition-colors duration-200 ${
                    i < 3 ? 'bg-[#FF0033]/[0.02]' : ''
                  }`}
                >
                  <td className="py-5 px-4">
                    <span
                      className={`text-lg font-bold font-mono ${
                        i === 0
                          ? 'text-[#FF0033]'
                          : i === 1
                          ? 'text-[#FF0033]/70'
                          : i === 2
                          ? 'text-[#FF0033]/40'
                          : 'text-white/20'
                      }`}
                      style={{ fontFamily: 'Space Mono, monospace' }}
                    >
                      {account.rank}
                    </span>
                  </td>
                  <td className="py-5 px-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-sm font-bold text-white/80"
                        style={{ fontFamily: 'Space Mono, monospace' }}
                      >
                        {account.handle}
                      </span>
                      {i < 3 && (
                        <span className="text-[10px] px-2 py-0.5 border border-[#FF0033]/30 text-[#FF0033] font-mono uppercase tracking-wider">
                          REJECTED
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-5 px-4 hidden sm:table-cell">
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-1.5 bg-white/5 overflow-hidden">
                        <div
                          className="h-full bg-[#FF0033] progress-glitch"
                          style={{ width: `${account.slopScore}%` }}
                        />
                      </div>
                      <span
                        className="text-xs font-mono text-[#FF0033]"
                        style={{ fontFamily: 'Space Mono, monospace' }}
                      >
                        {account.slopScore}%
                      </span>
                    </div>
                  </td>
                  <td className="py-5 px-4 hidden md:table-cell">
                    <span
                      className="text-sm text-white/30 font-mono"
                      style={{ fontFamily: 'Space Mono, monospace' }}
                    >
                      {account.posts.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-5 px-4 hidden lg:table-cell">
                    <span
                      className="text-sm text-white/30 font-mono"
                      style={{ fontFamily: 'Space Mono, monospace' }}
                    >
                      {account.followers}
                    </span>
                  </td>
                  <td className="py-5 px-4">
                    <span className="text-sm text-white/40">
                      {account.offense}
                    </span>
                  </td>
                  <td className="py-5 px-4 text-center">
                    <TrendIcon trend={account.trend} />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-xs text-white/15 font-mono tracking-wider" style={{ fontFamily: 'Space Mono, monospace' }}>
            * Leaderboard ini bersifat satir. Slop score dihitung berdasarkan frekuensi posting, originalitas konten, dan tingkat ke-"template"-an.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
