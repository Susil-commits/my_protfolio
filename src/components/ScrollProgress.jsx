import { useEffect, useRef, useState } from 'react';

export default function ScrollProgress() {
  const barRef = useRef(null);
  const [percent, setPercent] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const st = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, st / h)) : 0;
      if (barRef.current) {
        barRef.current.style.width = `${p * 100}%`;
        barRef.current.style.opacity = p > 0.005 ? '1' : '0';
      }
      setPercent(Math.round(p * 100));
      setShowTop(st > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div ref={barRef} className="scroll-progress" style={{ width: '0%', opacity: 0 }} aria-hidden="true" />
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        title="Back to top"
        className={`fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 px-3 py-2 rounded-full border border-slate-200/90 dark:border-white/[0.12] bg-white/85 dark:bg-[#07080a]/85 backdrop-blur-xl text-[11px] font-mono text-slate-700 dark:text-[#d4d4d8] hover:text-slate-900 dark:hover:text-white hover:border-[#ff6363]/45 shadow-lg dark:shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-all duration-300 cursor-pointer ${
          showTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#ff6363]" />
        <span className="tabular-nums">{String(percent).padStart(2, '0')}%</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </>
  );
}
