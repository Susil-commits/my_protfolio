import { useEffect, useRef } from 'react';
import { achievements } from '../data/portfolio';
import { useLightbox } from '../context/LightboxContext';
import SpotlightCard from './SpotlightCard';
import SafeImage from './SafeImage';

const ACHIEVEMENT_STYLES = [
  { bar: 'via-amber-400/70', well: 'bg-amber-50 dark:bg-amber-400/10 border-amber-200/70 dark:border-amber-400/25 text-amber-500 dark:text-amber-400', type: 'medal' },
  { bar: 'via-[#ff6363]/70', well: 'bg-rose-50 dark:bg-[#ff6363]/10 border-rose-200/70 dark:border-[#ff6363]/25 text-[#ff6363]', type: 'trophy' },
  { bar: 'via-[#63a1ff]/70', well: 'bg-blue-50 dark:bg-[#63a1ff]/10 border-blue-200/70 dark:border-[#63a1ff]/25 text-[#63a1ff]', type: 'award' },
  { bar: 'via-[#ff6363]/70', well: 'bg-rose-50 dark:bg-[#ff6363]/10 border-rose-200/70 dark:border-[#ff6363]/25 text-[#ff6363]', type: 'sparkles' },
  { bar: 'via-[#59d499]/70', well: 'bg-emerald-50 dark:bg-[#59d499]/10 border-emerald-200/70 dark:border-[#59d499]/25 text-[#59d499]', type: 'chart' },
  { bar: 'via-[#63a1ff]/70', well: 'bg-blue-50 dark:bg-[#63a1ff]/10 border-blue-200/70 dark:border-[#63a1ff]/25 text-[#63a1ff]', type: 'cpu' },
];

const AchievementIcon = ({ type }) => {
  switch (type) {
    case 'medal':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'trophy':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
      );
    case 'chart':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'cpu':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
};

export default function Achievements() {
  const sectionRef = useRef(null);
  const { open } = useLightbox();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right, .reveal-scale')
              .forEach((el) => {
                el.classList.add('revealed');
              });
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -32px 0px' }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="achievements" className="relative py-32 px-6 overflow-hidden">
      <div className="ambient-glow ambient-glow-white w-[400px] h-[400px] -bottom-10 left-1/3 opacity-10 animate-glow-pulse" />
      <div className="ambient-glow ambient-glow-white w-[200px] h-[200px] top-10 right-1/4 opacity-5 animate-float-slow" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="reveal-on-scroll section-badge mb-4 inline-flex">
            Achievements & Credentials
          </span>
          <h2 className="reveal-on-scroll section-title text-pearl mt-4">
            Recognition, Certifications & <span className="text-gradient-animated">Milestones</span>
          </h2>
          <p className="reveal-on-scroll text-mist text-sm max-w-xl mx-auto mt-4">
            Verified certifications from Oracle Cloud Infrastructure, NASSCOM, NPTEL, and hackathons with official credentials.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, i) => {
            const st = ACHIEVEMENT_STYLES[i % ACHIEVEMENT_STYLES.length];
            return (
            <SpotlightCard
              key={item.title}
              className="reveal-scale card-premium p-6 sm:p-7 group relative overflow-hidden flex flex-col justify-between rounded-2xl"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${st.bar} to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative z-10 tilt-pop flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${st.well}`}>
                    <AchievementIcon type={st.type} />
                  </div>
                  {item.certificates && item.certificates.length > 0 && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] bg-slate-100 dark:bg-[#111214] text-slate-600 dark:text-[#9c9c9d] px-2.5 py-1 rounded border border-slate-200 dark:border-[#2f3031]">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                      {item.certificates.length}{' '}
                      {item.certificates.length > 1 ? 'proofs' : 'proof'}
                    </span>
                  )}
                </div>

                <h3 className="text-slate-900 dark:text-white font-medium text-base leading-snug">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-[#9c9c9d] text-sm mt-3 leading-relaxed flex-grow">
                  {item.description}
                </p>

                {/* Certificate preview thumbnails */}
                {item.certificates && item.certificates.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-[#1b1c1e]">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#6a6b6c] mb-2.5">
                      Verified Credentials ({item.certificates.length})
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {item.certificates.map((cert, idx) => {
                        const thumbSrc =
                          typeof cert === 'string'
                            ? cert
                            : cert.thumb || cert.src || cert.full;
                        const fullSrc =
                          typeof cert === 'string'
                            ? cert
                            : cert.full || cert.src || cert.thumb;
                        const certLabel =
                          typeof cert === 'object' && cert.label
                            ? cert.label
                            : `Proof ${idx + 1}`;
                        const certTitle =
                          typeof cert === 'object' && cert.title
                            ? cert.title
                            : `${item.title} — ${certLabel}`;

                        return (
                          <button
                            key={idx}
                            onClick={() => open(fullSrc, certTitle, thumbSrc)}
                            onMouseEnter={() => {
                              if (fullSrc) {
                                const img = new Image();
                                img.src = fullSrc;
                              }
                            }}
                            aria-label={`View ${certTitle}`}
                            title={`Click to preview: ${certTitle}`}
                            className="relative group/proof rounded-lg overflow-hidden border border-slate-200 hover:border-slate-300 dark:border-[#2f3031] dark:hover:border-[#454647] transition-all duration-200 hover:scale-105 cursor-pointer focus:outline-none"
                          >
                            <div className="w-[72px] h-[72px] relative bg-slate-100 dark:bg-[#040506]">
                              <SafeImage
                                src={thumbSrc}
                                alt={certTitle}
                                title={certTitle}
                                className="w-full h-full object-cover"
                              />

                              {/* Subtle label tag at bottom */}
                              <span className="absolute bottom-0 inset-x-0 bg-white/95 dark:bg-[#07080a]/95 text-[8px] font-mono font-medium text-slate-900 dark:text-white text-center py-0.5 truncate px-1 border-t border-slate-200 dark:border-[#2f3031]">
                                {certLabel}
                              </span>
                            </div>

                            {/* Hover overlay with zoom icon */}
                            <span className="absolute inset-0 bg-black/0 group-hover/proof:bg-black/30 transition-colors duration-200 flex items-center justify-center">
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="white"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="opacity-0 group-hover/proof:opacity-100 transition-opacity duration-200 drop-shadow-md"
                              >
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                <line x1="11" y1="8" x2="11" y2="14" />
                                <line x1="8" y1="11" x2="14" y2="11" />
                              </svg>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
