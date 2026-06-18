'use client';

import { useState, useEffect, useCallback } from 'react';

export default function SlopEasterEgg() {
  const [clickCount, setClickCount] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [slopCount, setSlopCount] = useState(847293);

  // Increment slop counter continuously
  useEffect(() => {
    const interval = setInterval(() => {
      setSlopCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogoClick = useCallback(() => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount >= 5) {
      setShowMessage(true);
      setClickCount(0);
      setTimeout(() => setShowMessage(false), 4000);
    }
  }, [clickCount]);

  // Expose handler globally for the logo
  useEffect(() => {
    (window as unknown as Record<string, unknown>).__slopLogoClick = handleLogoClick;
    return () => {
      delete (window as unknown as Record<string, unknown>).__slopLogoClick;
    };
  }, [handleLogoClick]);

  return (
    <>
      {/* Live slop counter — fixed position, subtle */}
      <div className="fixed bottom-4 right-4 z-40 hidden lg:block">
        <div className="text-[10px] font-mono text-white/10 tracking-wider" style={{ fontFamily: 'Space Mono, monospace' }}>
          <span className="text-[#FF0033]/30">SLOP GENERATED:</span>{' '}
          <span className="text-white/15">{slopCount.toLocaleString()}</span>
        </div>
      </div>

      {/* Easter egg message */}
      {showMessage && (
        <div className="fixed inset-0 z-[99998] flex items-center justify-center pointer-events-none">
          <div className="bg-[#0A0A0A]/95 border border-[#FF0033] p-8 max-w-md text-center">
            <div className="text-[#FF0033] text-4xl font-bold font-mono mb-4" style={{ fontFamily: 'Space Mono, monospace' }}>
              {slopCount.toLocaleString()}
            </div>
            <p className="text-white/60 text-sm mb-2">
              pieces of AI slop generated since you opened this page.
            </p>
            <p className="text-[#FF0033] text-xs font-mono" style={{ fontFamily: 'Space Mono, monospace' }}>
              Now imagine the entire internet.
            </p>
          </div>
        </div>
      )}

      {/* Click counter hint */}
      {clickCount > 0 && clickCount < 5 && (
        <div className="fixed bottom-4 left-4 z-40">
          <div className="text-[10px] font-mono text-white/10" style={{ fontFamily: 'Space Mono, monospace' }}>
            [{clickCount}/5]
          </div>
        </div>
      )}
    </>
  );
}
