'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

function GlitchText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`glitch ${className}`} data-text={text}>
      {text}
    </span>
  );
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; color: string }[] = [];
    const colors = ['#FF0033', '#00F0FF', '#E8E8E8'];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.4;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

function AISlopRobot() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Ugly AI Robot SVG */}
      <svg viewBox="0 0 300 350" className="w-full max-w-[320px] float-anim" xmlns="http://www.w3.org/2000/svg">
        {/* Body - messy */}
        <rect x="80" y="100" width="140" height="160" rx="8" fill="#1A1A1A" stroke="#FF0033" strokeWidth="2" strokeDasharray="8 4"/>
        
        {/* Head - asymmetric */}
        <rect x="90" y="40" width="120" height="80" rx="4" fill="#111" stroke="#FF0033" strokeWidth="2"/>
        
        {/* Eyes - weird/mismatched */}
        <circle cx="125" cy="72" r="12" fill="none" stroke="#FF0033" strokeWidth="2"/>
        <circle cx="125" cy="72" r="4" fill="#FF0033"/>
        <circle cx="175" cy="68" r="8" fill="none" stroke="#00F0FF" strokeWidth="2"/>
        <circle cx="175" cy="68" r="3" fill="#00F0FF"/>
        
        {/* Mouth - glitchy line */}
        <line x1="120" y1="95" x2="155" y2="95" stroke="#FF0033" strokeWidth="2"/>
        <line x1="158" y1="92" x2="180" y2="98" stroke="#00F0FF" strokeWidth="2"/>
        
        {/* Antenna - crooked */}
        <line x1="150" y1="40" x2="140" y2="15" stroke="#FF0033" strokeWidth="2"/>
        <circle cx="140" cy="12" r="5" fill="#FF0033" opacity="0.6">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite"/>
        </circle>
        
        {/* Arms - too many, defective */}
        <line x1="80" y1="140" x2="40" y2="120" stroke="#FF0033" strokeWidth="3"/>
        <line x1="40" y1="120" x2="25" y2="145" stroke="#FF0033" strokeWidth="2"/>
        <line x1="220" y1="140" x2="260" y2="115" stroke="#00F0FF" strokeWidth="3"/>
        <line x1="260" y1="115" x2="275" y2="140" stroke="#00F0FF" strokeWidth="2"/>
        {/* Extra broken arm */}
        <line x1="80" y1="180" x2="35" y2="190" stroke="#FF0033" strokeWidth="2" strokeDasharray="4 4"/>
        <line x1="35" y1="190" x2="20" y2="175" stroke="#FF0033" strokeWidth="2"/>
        
        {/* Gibberish text on body */}
        <text x="100" y="155" fill="#FF0033" fontSize="8" fontFamily="monospace" opacity="0.7">01001110</text>
        <text x="100" y="170" fill="#00F0FF" fontSize="7" fontFamily="monospace" opacity="0.5">slop_v2.1</text>
        <text x="100" y="185" fill="#FF0033" fontSize="6" fontFamily="monospace" opacity="0.6">ERROR_404</text>
        <text x="100" y="200" fill="#00F0FF" fontSize="7" fontFamily="monospace" opacity="0.4">prompt: "be</text>
        <text x="100" y="215" fill="#FF0033" fontSize="6" fontFamily="monospace" opacity="0.5">creative" → NaN</text>
        
        {/* Legs */}
        <line x1="120" y1="260" x2="110" y2="310" stroke="#FF0033" strokeWidth="3"/>
        <line x1="180" y1="260" x2="190" y2="310" stroke="#00F0FF" strokeWidth="3"/>
        
        {/* Glitch lines */}
        <line x1="95" y1="130" x2="205" y2="132" stroke="#FF0033" strokeWidth="1" opacity="0.3"/>
        <line x1="100" y1="175" x2="200" y2="173" stroke="#00F0FF" strokeWidth="1" opacity="0.3"/>
        
        {/* REJECTED stamp */}
        <text x="110" y="340" fill="#FF0033" fontSize="14" fontFamily="monospace" fontWeight="bold" opacity="0.8" transform="rotate(-8, 130, 340)">
          ⚠ AI GENERATED ⚠
        </text>
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const target = 87;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCounter(target);
        clearInterval(timer);
      } else {
        setCounter(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Particle Background */}
      <ParticleField />

      {/* Horizontal glitch lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-px bg-[#FF0033]/20"
            style={{ top: `${20 + i * 15}%` }}
            animate={{
              x: ['-100%', '100%'],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-5rem)]">
          {/* Left: Text Content */}
          <div className="flex flex-col gap-8 lg:pr-8">
            {/* Section Label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-label">// Stop the Slop</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[0.95] tracking-tight"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <GlitchText text="Stop" className="block" />
                <span className="block text-[#FF0033]">Feeding</span>
                <span className="block">the</span>
                <span className="block text-[#00F0FF]">Slop</span>
                <span className="block">Machine</span>
              </h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl text-white/50 max-w-lg leading-relaxed"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Twitter/X is drowning in AI-generated garbage. 
              <span className="text-white/80"> We're here to flush it out.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="https://twitter.com/intent/tweet?text=Stop%20Feeding%20the%20Slop%20Machine%20%E2%80%A2%20%23NoSlop%20%23AntiAI%20%40NoSlop"
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn cyber-btn-red"
              >
                🐦 Laporkan Slop di X
              </a>
              <a href="#tools" className="cyber-btn cyber-btn-cyan">
                🔍 Cek Sekarang
              </a>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex flex-wrap gap-6 pt-4 border-t border-white/5"
            >
              <div>
                <div className="text-2xl font-bold text-[#FF0033] font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
                  {counter}%
                </div>
                <div className="text-xs text-white/30 tracking-wider uppercase font-mono">AI Content Flood</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#00F0FF] font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
                  ∞
                </div>
                <div className="text-xs text-white/30 tracking-wider uppercase font-mono">Slop Posts/Day</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
                  0
                </div>
                <div className="text-xs text-white/30 tracking-wider uppercase font-mono">Soul Detected</div>
              </div>
            </motion.div>
          </div>

          {/* Right: AI Slop Robot Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <AISlopRobot />
            
            {/* Glitch overlay on robot */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-full h-2 bg-[#FF0033]/10"
                  style={{ top: `${30 + i * 25}%` }}
                  animate={{
                    x: [0, 10, -5, 0],
                    opacity: [0, 0.3, 0],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                    repeatDelay: 2 + i,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs text-white/20 tracking-[0.3em] uppercase font-mono">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
}
