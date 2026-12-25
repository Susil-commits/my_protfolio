import { useEffect, useRef } from 'react';
import { certifications } from '../data/portfolio';
import { useLightbox } from '../context/LightboxContext';
import SpotlightCard from './SpotlightCard';
import SafeImage from './SafeImage';

const CERT_STYLES = [
  {
    well: 'bg-rose-50 dark:bg-[#ff6363]/10 border-rose-200/70 dark:border-[#ff6363]/25 text-[#ff6363]',
    bar: 'via-[#ff6363]/60',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    well: 'bg-blue-50 dark:bg-[#63a1ff]/10 border-blue-200/70 dark:border-[#63a1ff]/25 text-[#63a1ff]',
    bar: 'via-[#63a1ff]/60',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="2" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    well: 'bg-emerald-50 dark:bg-[#59d499]/10 border-emerald-200/70 dark:border-[#59d499]/25 text-[#59d499]',
    bar: 'via-[#59d499]/60',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
  },
];

export default function Certifications() {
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
    <section ref={sectionRef} id="certifications" className="relative py-32 px-6 overflow-hidden">
      <div className="ambient-glow ambient-glow-white w-[400px] h-[400px] -bottom-10 right-1/4 opacity-10 animate-glow-pulse" />
      <div className="ambient-glow ambient-glow-white w-[200px] h-[200px] top-10 left-10 opacity-5 animate-float-slow" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="reveal-on-scroll section-badge mb-4 inline-flex">
            Bootcamps & Courses
          </span>
          <h2 className="reveal-on-scroll section-title text-pearl mt-4">
            Hands-On <span className="text-gradient-animated">Bootcamps</span>
          </h2>
          <p className="reveal-on-scroll text-mist mt-4 max-w-lg mx-auto text-sm">
            Intensive practical workshops in full-stack web and backend engineering — click any card to preview.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((item, i) => {
            const thumbSrc =
              typeof item.certificate === 'string'
                ? item.certificate
                : item.certificate?.thumb || item.certificate?.full;
            const fullSrc =
              typeof item.certificate === 'string'
                ? item.certificate
                : item.certificate?.full || item.certificate?.thumb;
            const certTitle =
              typeof item.certificate === 'object' && item.certificate?.title
                ? item.certificate.title
                : `${item.title} Certificate`;

            const st = CERT_STYLES[i % CERT_STYLES.length];
            return (
              <SpotlightCard
                key={item.title}
                as="button"
                onClick={() => open(fullSrc, certTitle, thumbSrc)}
                onMouseEnter={() => {
                  if (fullSrc) {
                    const img = new Image();
                    img.src = fullSrc;
                  }
                }}
                aria-label={`Preview ${item.title} certificate`}
                title="Click to preview certificate"
                className="reveal-scale card-premium p-6 group relative overflow-hidden text-left cursor-pointer w-full flex flex-col justify-between rounded-2xl"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${st.bar} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="relative z-10 tilt-pop flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${st.well}`}>
                      {st.icon}
                    </div>
                    <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] flex items-center justify-center text-slate-500 group-hover:text-slate-900 group-hover:border-slate-300 dark:text-[#9c9c9d] dark:group-hover:text-white dark:group-hover:border-white/20 transition-all duration-200">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        <line x1="11" y1="8" x2="11" y2="14" />
                        <line x1="8" y1="11" x2="14" y2="11" />
                      </svg>
                    </span>
                  </div>

                  {/* Certificate thumbnail using SafeImage */}
                  <div className="relative mb-4 aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 group-hover:border-slate-300 dark:border-white/[0.08] dark:group-hover:border-white/20 transition-colors duration-300 bg-slate-100 dark:bg-[#040506]">
                    <SafeImage
                      src={thumbSrc}
                      alt={`${item.title} certificate`}
                      title={certTitle}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-3 py-1 rounded-full bg-white/95 dark:bg-[#07080a]/95 border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white text-[11px] font-mono shadow-lg">
                        Preview Certificate
                      </span>
                    </div>
                  </div>

                  <h3 className="text-slate-900 dark:text-white font-medium text-base leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-[#9c9c9d] text-sm mt-2 leading-relaxed flex-grow">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
