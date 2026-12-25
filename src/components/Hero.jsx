import { useEffect, useRef, useState } from 'react';
import { personal, hero, skills } from '../data/portfolio';
import { useMagnetic } from '../hooks/useMagnetic';
import RotatingText from './RotatingText';
import ProfileAvatar3D from './ProfileAvatar3D';

const HERO_METRICS = [
  { value: '19.4K RPS', label: 'Peak Go Throughput' },
  { value: '60 Hz', label: 'Kafka Telemetry Stream' },
  { value: '3× Certified', label: 'Oracle Cloud & AI' },
  { value: '6 Shipped', label: 'Production Platforms' },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const viewWork = useMagnetic(0.4);
  const getInTouch = useMagnetic(0.4);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Parallax tilt on hero content
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    function handleMouseMove(e) {
      const rect = section.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      setTilt({ x: dy * -4, y: dx * 4 });
    }
    function handleMouseLeave() {
      setTilt({ x: 0, y: 0 });
    }

    section.addEventListener('mousemove', handleMouseMove, { passive: true });
    section.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right, .reveal-scale, .char-stagger')
              .forEach((el) => {
                el.classList.add('revealed');
              });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Build staggered name chars
  const nameParts = [];
  let nameCharIdx = 0;
  personal.name.split(' ').forEach((word, wi, arr) => {
    nameParts.push(
      <span key={`w${wi}`} className="whitespace-nowrap">
        {word.split('').map((ch) => {
          const idx = nameCharIdx++;
          return (
            <span
              key={idx}
              className="char-stagger"
              style={{ transitionDelay: `${0.2 + idx * 0.04}s` }}
            >
              {ch}
            </span>
          );
        })}
      </span>
    );
    if (wi < arr.length - 1) {
      nameParts.push(' ');
      nameCharIdx++;
    }
  });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24 pb-24 sm:pt-28 sm:pb-24"
    >
      {/* Main content with parallax tilt */}
      <div
        className="max-w-5xl mx-auto text-center relative"
        style={{
          zIndex: 10,
          transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.15s ease-out',
          willChange: 'transform',
        }}
      >
        {/* Status pill */}
        <div className="reveal-on-scroll flex justify-center mb-6">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-[#0c0d10]/80 backdrop-blur-md text-[11px] font-mono tracking-wide text-slate-700 dark:text-[#d4d4d8] hover:border-[#ff6363]/40 dark:hover:border-[#ff6363]/40 transition-colors duration-200 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#59d499] opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#59d499]" />
            </span>
            <span>Open to Software &amp; AI Engineering Roles</span>
            <span className="text-slate-400 dark:text-[#6a6b6c]">·</span>
            <span className="text-slate-500 dark:text-[#9c9c9d]">{personal.location}</span>
          </a>
        </div>

        {/* 3D Profile Avatar */}
        <ProfileAvatar3D />

        {/* Rotating roles subheading */}
        <div className="reveal-on-scroll flex items-center justify-center gap-3 sm:gap-4 mb-4">
          <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-slate-300 dark:to-[#2f3031]" />
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] font-semibold text-[#ff6363]">
            <RotatingText words={hero.roles} />
          </p>
          <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-slate-300 dark:to-[#2f3031]" />
        </div>

        {/* Main heading — staggered char reveal */}
        <h1
          className="font-bold tracking-tight mb-5 leading-[1.02] text-slate-900 dark:text-white"
          style={{
            fontFamily: 'var(--font-display, var(--font-inter, sans-serif))',
            fontSize: 'clamp(2.35rem, 5.8vw, 4.1rem)',
            letterSpacing: '-0.035em',
          }}
        >
          <span className="text-gradient-accent">{nameParts}</span>
        </h1>

        {/* Tagline */}
        <p
          className="reveal-on-scroll text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8 px-2 text-slate-600 dark:text-[#9c9c9d]"
        >
          {hero.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="reveal-on-scroll flex flex-wrap items-center justify-center gap-3 sm:gap-3.5 mb-10 px-2">
          <a href="#projects" className="btn-primary group !py-2.5 !px-5" {...viewWork}>
            View Work
            <svg
              width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a href="#contact" className="btn-outline group !py-2.5 !px-5" {...getInTouch}>
            Get in Touch
            <svg
              width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
            className="hidden sm:inline-flex items-center gap-2 py-2.5 px-4 rounded-lg text-[13px] font-medium text-slate-600 dark:text-[#9c9c9d] hover:text-slate-900 dark:hover:text-white border border-transparent hover:border-slate-200 dark:hover:border-white/10 hover:bg-white/70 dark:hover:bg-white/[0.04] transition-all duration-200 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span>Quick Search</span>
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#1b1c1e] border border-slate-200 dark:border-[#2f3031] text-slate-500 dark:text-[#9c9c9d]">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Key Engineering Telemetry Strip */}
        <div className="reveal-on-scroll max-w-3xl mx-auto mb-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/[0.08] bg-slate-200/80 dark:bg-white/[0.06] shadow-sm dark:shadow-[0_14px_38px_-14px_rgba(0,0,0,0.6)]">
            {HERO_METRICS.map((m) => (
              <div
                key={m.label}
                className="px-4 py-3.5 bg-white/85 dark:bg-[#07080a]/85 backdrop-blur-md text-center transition-colors duration-200 hover:bg-white dark:hover:bg-[#0d0e12]"
              >
                <div className="text-sm sm:text-base font-semibold tracking-tight text-slate-900 dark:text-white font-mono">
                  {m.value}
                </div>
                <div className="text-[10px] uppercase tracking-[0.12em] text-slate-500 dark:text-[#6a6b6c] mt-0.5 font-mono">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="reveal-on-scroll inline-flex flex-col items-center gap-2 group"
        >
          <div
            className="relative w-5 h-8 rounded-full border border-slate-300 dark:border-white/15 group-hover:border-[#ff6363]/50 flex justify-center pt-1.5 overflow-hidden transition-colors"
          >
            <div
              className="w-1 h-2 rounded-full"
              style={{
                background: '#ff6363',
                animation: 'scrollBounce 1.6s cubic-bezier(0.37, 0, 0.63, 1) infinite',
                boxShadow: '0 0 8px rgba(255, 99, 99, 0.8)',
              }}
            />
          </div>
          <p
            className="text-[9px] uppercase tracking-[0.3em] font-mono text-slate-500 dark:text-[#6a6b6c] group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
          >
            Scroll
          </p>
        </a>
      </div>

      {/* Corner decorations — Raycast Hairline Strokes */}
      <div
        className="absolute top-12 left-12 w-20 h-20 rounded-tl-2xl hidden lg:block pointer-events-none border-t border-l border-slate-200 dark:border-white/[0.07]"
      />
      <div
        className="absolute bottom-12 right-12 w-20 h-20 rounded-br-2xl hidden lg:block pointer-events-none border-b border-r border-[#ff6363]/20"
      />

      {/* Infinite Tech Marquee — Raycast Cockpit Dock */}
      <div
        className="absolute bottom-0 left-0 w-full overflow-hidden py-3 backdrop-blur-md border-t border-slate-200 dark:border-white/[0.06] bg-white/85 dark:bg-[rgba(4,5,6,0.85)] z-20 marquee-mask"
      >
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-0 px-6">
              {skills.flatMap((s) => s.items).map((tech, idx) => (
                <span key={`${i}-${idx}`} className="flex items-center">
                  <span
                    className="text-xs font-mono tracking-[0.14em] uppercase whitespace-nowrap px-6 text-slate-600 dark:text-[#9c9c9d]"
                  >
                    {tech}
                  </span>
                  {/* Glowing separator — Coral Pulse, Cobalt, Success Green */}
                  <span
                    className="w-1 h-1 rounded-full flex-shrink-0"
                    style={{
                      background: idx % 3 === 0
                        ? '#ff6363'
                        : idx % 3 === 1
                        ? '#63a1ff'
                        : '#59d499',
                      boxShadow: `0 0 6px currentColor`,
                    }}
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll bounce keyframe */}
      <style>{`
        @keyframes scrollBounce {
          0% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(10px); opacity: 0.3; }
          51% { transform: translateY(-10px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
