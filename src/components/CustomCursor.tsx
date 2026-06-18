'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window;
    if (isTouchDevice) return;

    const moveHandler = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const overHandler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], textarea, input')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveHandler);
    window.addEventListener('mouseover', overHandler);

    return () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseover', overHandler);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer ring */}
      <div
        className="fixed pointer-events-none z-[99999] mix-blend-difference hidden md:block"
        style={{
          left: pos.x - (isHovering ? 20 : 12),
          top: pos.y - (isHovering ? 20 : 12),
          width: isHovering ? 40 : 24,
          height: isHovering ? 40 : 24,
          border: '1.5px solid #FF0033',
          transition: 'all 0.15s ease-out',
        }}
      />
      {/* Inner dot */}
      <div
        className="fixed pointer-events-none z-[99999] hidden md:block"
        style={{
          left: pos.x - 2,
          top: pos.y - 2,
          width: 4,
          height: 4,
          background: isHovering ? '#00F0FF' : '#FF0033',
          transition: 'background 0.15s, all 0.08s ease-out',
        }}
      />
    </>
  );
}
