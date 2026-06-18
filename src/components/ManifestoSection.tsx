'use client';

import { motion } from 'framer-motion';

const manifestoPoints = [
  {
    number: '01',
    title: 'AI itu tool, bukan pengganti otak.',
    text: 'Pakai AI buat bantu riset, edit, atau translate. Tapi kalau seluruh tweet kamu itu output ChatGPT yang kamu copy-paste tanpa sentuhan manusia — kamu bukan creator. Kamu adalah printer.',
  },
  {
    number: '02',
    title: '"Thoughts?" bukan konten.',
    text: 'Posting screenshot orang lain terus nanya "thoughts?" itu bukan engagement. Itu kemalasan yang dibungkus engagement-bait. Kamu cuma minta orang lain mikir buat kamu.',
  },
  {
    number: '03',
    title: 'Quote-posting bukan wisdom.',
    text: 'Retweet quote Warren Buffett yang kamu generate pakai AI bukan berarti kamu bijak. Itu berarti kamu punya akses ke internet dan niat buruk.',
  },
  {
    number: '04',
    title: 'Thread 🧵 yang isinya filler = sampah.',
    text: 'Kalau thread 10-tweet kamu bisa diringkas jadi satu paragraf, berarti 9 tweet itu cuma padding. Kamu nggak menambah nilai — kamu menambah scroll.',
  },
  {
    number: '05',
    title: 'Konten AI yang nggak di-label = penipuan.',
    text: 'Kalau kamu generate gambar pakai Midjourney, tulis pakai GPT, atau edit pakai AI — dan kamu nggak bilang — kamu bohong. Simpel.',
  },
  {
    number: '06',
    title: 'Kami nggak anti-AI. Kami anti-slop.',
    text: 'AI yang dipakai dengan skill, taste, dan intent? Keren. AI yang dipakai buat spam 100 tweet generik per hari? Itu slop. Dan slop nggak punya tempat di timeline kami.',
  },
];

export default function ManifestoSection() {
  return (
    <section id="manifesto" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#FF0033]/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="section-label block mb-4">// Kenapa Kami Anti Slop</span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            The <span className="text-[#FF0033]">Manifesto</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-xl text-lg">
            Bukan sekadar opini. Ini prinsip kami soal konten di internet.
          </p>
        </motion.div>

        {/* Manifesto Points — NOT standard grid, bespoke staggered layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6">
          {manifestoPoints.map((point, i) => {
            // Staggered layout: alternate between wider and narrower
            const isEven = i % 2 === 0;
            const isThird = i % 3 === 2;

            return (
              <motion.div
                key={point.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`group ${
                  isThird
                    ? 'lg:col-span-5'
                    : isEven
                    ? 'lg:col-span-7'
                    : 'lg:col-span-6'
                } ${i >= 4 ? 'lg:col-span-6' : ''}`}
              >
                <div className="relative p-6 lg:p-8 border border-white/5 bg-[#0D0D0D] hover:border-[#FF0033]/20 transition-colors duration-300 h-full">
                  {/* Number */}
                  <div
                    className="text-5xl lg:text-6xl font-bold text-white/[0.03] absolute top-4 right-4 group-hover:text-[#FF0033]/[0.06] transition-colors duration-300"
                    style={{ fontFamily: 'Space Mono, monospace' }}
                  >
                    {point.number}
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-baseline gap-3 mb-4">
                      <span
                        className="text-xs font-mono text-[#FF0033] tracking-wider"
                        style={{ fontFamily: 'Space Mono, monospace' }}
                      >
                        {point.number}
                      </span>
                      <div className="flex-1 h-px bg-white/5" />
                    </div>

                    <h3
                      className="text-lg lg:text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors duration-200 mb-3"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {point.title}
                    </h3>

                    <p className="text-sm text-white/35 leading-relaxed group-hover:text-white/50 transition-colors duration-200">
                      {point.text}
                    </p>
                  </div>

                  {/* Corner accent */}
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-transparent group-hover:border-[#FF0033]/30 transition-colors duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 text-center"
        >
          <div className="inline-block">
            <p
              className="text-xl sm:text-2xl font-bold text-white/80 italic"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              "The internet was built by humans.
            </p>
            <p
              className="text-xl sm:text-2xl font-bold text-[#FF0033] italic mt-1"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              It's time to take it back."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
