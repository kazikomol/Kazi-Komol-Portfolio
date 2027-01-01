import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (dotRef.current) dotRef.current.style.transform = `translate(${x - 4}px, ${y - 4}px)`;
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="fixed top-0 left-0 z-[200] pointer-events-none hidden md:block h-9 w-9 rounded-full border border-emerald-400/70 will-change-transform" />
      <div ref={dotRef} aria-hidden="true" className="fixed top-0 left-0 z-[200] pointer-events-none hidden md:block h-2 w-2 rounded-full bg-emerald-400 will-change-transform" />
    </>
  );
};
export default CustomCursor;
