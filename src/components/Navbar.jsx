import { useState, useEffect, useRef } from 'react';
import { personal } from '../data/portfolio';
import { useMagnetic } from '../hooks/useMagnetic';
import { useTheme } from '../context/ThemeContext';
import { useScrollSpy } from '../hooks/useScrollSpy';

const LinkedinIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);
const GithubIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);
const DownloadIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);
const ChevronIcon = ({ className = '' }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${className}`}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const MernIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);
const AiIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M9 9h.01M15 9h.01M9 15c1 1 2 1.5 3 1.5s2-.5 3-1.5" />
  </svg>
);

function ResumeIcon({ name }) {
  return name === 'mern' ? MernIcon : AiIcon;
}

function MagneticSocialLink({ url, label, icon }) {
  const magnetic = useMagnetic(0.2);
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-[#2f3031] bg-slate-100/80 dark:bg-[#111214] flex items-center justify-center text-slate-600 dark:text-[#9c9c9d] hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-[#454647] hover:bg-slate-200/80 dark:hover:bg-[#1b1c1e] transition-all duration-200"
      {...magnetic}
    >
      {icon}
    </a>
  );
}

function SocialLinks({ className = '' }) {
  const items = [
    { label: 'LinkedIn', url: personal.social.linkedin, icon: LinkedinIcon },
    { label: 'GitHub', url: personal.social.github, icon: GithubIcon },
  ].filter((s) => s.url);

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {items.map((s) => (
        <MagneticSocialLink key={s.label} {...s} />
      ))}
    </div>
  );
}

function CvButton({ className = '', onClick }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (personal.resumes.length === 1) {
    const single = personal.resumes[0];
    return (
      <a
        href={single.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label="Download CV"
        className={`btn-primary !py-2 !px-4 text-xs gap-1.5 inline-flex items-center ${className}`}
      >
        {DownloadIcon}
        <span>CV</span>
      </a>
    );
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          onClick?.();
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        className="btn-primary !py-2 !px-4 text-xs gap-1.5"
      >
        {DownloadIcon}
        <span>CV</span>
        <ChevronIcon className={open ? 'rotate-180' : ''} />
      </button>

      {/* Dropdown panel */}
      <div
        role="menu"
        className={`absolute right-0 top-full mt-2 w-64 origin-top-right z-50 transition-all duration-200 ${
          open ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
        }`}
      >
        <div className="rounded-xl border border-slate-200 dark:border-[#2f3031] bg-white/95 dark:bg-[#07080a]/95 backdrop-blur-2xl shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-1.5 overflow-hidden">
          <p className="px-3 pt-2 pb-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-[#6a6b6c]">
            Select resume
          </p>
          {personal.resumes.map((r) => {
            const disabled = !r.url;
            const content = (
              <>
                <span className="w-8 h-8 shrink-0 rounded-lg bg-slate-100 dark:bg-[#111214] border border-slate-200 dark:border-[#2f3031] flex items-center justify-center text-slate-600 dark:text-[#9c9c9d] group-hover:text-slate-900 dark:group-hover:text-white group-hover:border-slate-300 dark:group-hover:border-[#454647] transition-colors duration-200">
                  <ResumeIcon name={r.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium text-slate-900 dark:text-white truncate">{r.role}</span>
                  <span className="block text-[11px] text-slate-500 dark:text-[#6a6b6c] truncate">{r.subtitle}</span>
                </span>
                {disabled ? (
                  <span className="shrink-0 text-[9px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#9c9c9d] bg-slate-100 dark:bg-[#1b1c1e] border border-slate-200 dark:border-[#2f3031] px-2 py-0.5 rounded">
                    Soon
                  </span>
                ) : (
                  <span className="shrink-0 text-slate-400 dark:text-[#6a6b6c] group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-200">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:translate-x-0.5">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                )}
              </>
            );
            return disabled ? (
              <div
                key={r.role}
                role="menuitem"
                aria-disabled="true"
                className="group flex items-center gap-2.5 px-2.5 py-2 rounded-lg opacity-50 cursor-not-allowed"
              >
                {content}
              </div>
            ) : (
              <a
                key={r.role}
                role="menuitem"
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="group flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors duration-200"
              >
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MobileCv({ onNavigate }) {
  const [open, setOpen] = useState(false);

  if (personal.resumes.length === 1) {
    const single = personal.resumes[0];
    return (
      <div className="w-full flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.18em] text-slate">Resume</span>
        <a
          href={single.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          aria-label="Download CV"
          className="btn-primary !py-2 !px-4 text-xs gap-1.5 inline-flex items-center"
        >
          {DownloadIcon}
          <span>CV</span>
        </a>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.18em] text-slate">Resume</span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="btn-primary !py-2 !px-4 text-xs gap-1.5"
        >
          {DownloadIcon}
          <span>CV</span>
          <ChevronIcon className={open ? 'rotate-180' : ''} />
        </button>
      </div>

      <div
        className={`grid transition-all duration-300 ${
          open ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-2xl border border-slate-200 dark:border-[#2f3031] bg-slate-50 dark:bg-[#111214] backdrop-blur-xl p-2 space-y-1">
            {personal.resumes.map((r) => {
              const disabled = !r.url;
              const content = (
                <>
                  <span className="w-9 h-9 shrink-0 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-white/60">
                    <ResumeIcon name={r.icon} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white truncate">{r.role}</span>
                    <span className="block text-[11px] text-slate-500 dark:text-[#6a6b6c] truncate">{r.subtitle}</span>
                  </span>
                  {disabled ? (
                    <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-amber-700 bg-amber-500/10 border border-amber-500/20 px-2 py-1 rounded-full">
                      Soon
                    </span>
                  ) : null}
                </>
              );
              return disabled ? (
                <div
                  key={r.role}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl opacity-60 cursor-not-allowed"
                >
                  {content}
                </div>
              ) : (
                <a
                  key={r.role}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onNavigate}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors duration-300"
                >
                  {content}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const magnetic = useMagnetic(0.2);
  
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className={`w-8 h-8 rounded-lg border border-slate-200 dark:border-[#2f3031] bg-slate-100/80 dark:bg-[#111214] flex items-center justify-center text-slate-600 dark:text-[#9c9c9d] hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-[#454647] hover:bg-slate-200/80 dark:hover:bg-[#1b1c1e] transition-all duration-200 cursor-pointer ${className}`}
      {...magnetic}
    >
      {theme === 'dark' ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      )}
    </button>
  );
}

const MoreItemIcon = ({ id }) => {
  switch (id) {
    case 'education':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'achievements':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      );
    default:
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
  }
};

function MoreDropdown({ activeSection, onNavigate }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const moreItems = [
    { label: 'Education', id: 'education' },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Certifications', id: 'certifications' },
  ];

  const isMoreActive = moreItems.some((item) => activeSection === item.id);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        className={`relative px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 rounded-lg flex items-center gap-1 cursor-pointer ${
          isMoreActive || open
            ? 'text-slate-900 bg-slate-100 dark:text-white dark:bg-white/[0.08]'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 dark:text-[#9c9c9d] dark:hover:text-white dark:hover:bg-white/[0.04]'
        }`}
      >
        <span>More</span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 top-full mt-2 w-44 origin-top z-50 transition-all duration-200 ${
          open ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
        }`}
      >
        <div className="rounded-xl border border-slate-200 dark:border-[#2f3031] bg-white/95 dark:bg-[#07080a]/95 backdrop-blur-2xl shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-1.5 space-y-0.5">
          {moreItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  setOpen(false);
                  onNavigate?.(e, item.id);
                }}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-white/[0.1] dark:text-white font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-[#9c9c9d] dark:hover:text-white dark:hover:bg-white/[0.05]'
                }`}
              >
                <span className={isActive ? 'text-[#ff6363]' : 'opacity-75'}>
                  <MoreItemIcon id={item.id} />
                </span>
                <span>{item.label}</span>
                {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#ff6363]" />}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CommandPaletteButton({ className = '' }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
      aria-label="Open Command Palette (Ctrl+K)"
      title="Quick Search & Navigation (Ctrl+K)"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#2f3031] bg-slate-100/80 dark:bg-[#111214] hover:bg-slate-200/80 dark:hover:bg-[#1b1c1e] text-slate-600 dark:text-[#9c9c9d] hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-[#454647] text-xs font-mono transition-all duration-200 cursor-pointer ${className}`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <span className="hidden sm:inline text-[10px] text-slate-500 dark:text-[#6a6b6c] font-bold">⌘K</span>
    </button>
  );
}

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'achievements', 'certifications', 'contact'];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll completely when mobile menu is active & allow Escape close
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  // Auto-close on viewport expansion
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileOpen]);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    // Immediately unlock body scroll and close the mobile overlay
    document.body.style.overflow = '';
    setMobileOpen(false);

    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right, .reveal-scale, .char-stagger')
          .forEach((child) => child.classList.add('revealed'));

        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', `#${sectionId}`);
      }
    });
  };

  const desktopPrimaryLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience'];
  const allLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Achievements', 'Certifications', 'Contact'];

  return (
    <>
    <div className={`fixed inset-x-0 mx-auto w-[calc(100%-1.5rem)] sm:w-[calc(100%-2.5rem)] max-w-5xl z-50 pointer-events-none transition-all duration-300 ${scrolled ? 'top-2.5 sm:top-3.5' : 'top-3 sm:top-5'}`}>
      <nav
        className={`pointer-events-auto w-full rounded-2xl border backdrop-blur-2xl px-4 sm:px-5 flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300 ${
          scrolled
            ? 'py-2 sm:py-2.5 border-slate-300/90 dark:border-white/[0.12] bg-white/92 dark:bg-[#07080a]/92 shadow-[0_18px_44px_-8px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)]'
            : 'py-2.5 sm:py-3 border-slate-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#07080a]/75 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_14px_38px_-10px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.05)]'
        }`}
      >
        {/* Left: Logo with Raycast Coral Diamond Mark */}
        <div className="flex items-center justify-start shrink-0">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center text-sm sm:text-base font-medium tracking-tight text-slate-900 dark:text-white group relative shrink-0"
          >
            {/* Raycast Coral Diamond Mark with Diagonal Slash */}
            <span className="w-5 h-5 rounded-[5px] bg-[#ff6363] mr-2.5 flex items-center justify-center shadow-[0_0_12px_rgba(255,99,99,0.5)] transition-transform duration-300 group-hover:scale-105 shrink-0 overflow-hidden relative">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#040506" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="20" x2="20" y2="4" />
                <polyline points="15 4 20 4 20 9" />
              </svg>
            </span>
            <span className="text-slate-900 dark:text-white font-medium tracking-tight text-[14px] sm:text-[15px]">
              {personal.logo}<span className="text-[#ff6363]">.</span>
            </span>
          </a>
        </div>

        {/* Center: Desktop Navigation Links (Inter 13px Ash -> Pure White) */}
        <div className="hidden lg:flex items-center justify-center gap-1 xl:gap-1.5 shrink-0">
          {desktopPrimaryLinks.map((l) => {
            const sectionId = l.toLowerCase();
            const isActive = activeSection === sectionId;
            return (
              <a
                key={l}
                href={`#${sectionId}`}
                onClick={(e) => handleNavClick(e, sectionId)}
                className={`relative px-3 py-1.5 text-[13px] font-medium transition-all duration-200 rounded-lg inline-flex items-center gap-1.5 ${
                  isActive
                    ? 'text-slate-900 bg-slate-100 dark:text-white dark:bg-white/[0.08]'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 dark:text-[#9c9c9d] dark:hover:text-white dark:hover:bg-white/[0.04]'
                }`}
              >
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#ff6363] shadow-[0_0_6px_rgba(255,99,99,0.75)]" />}
                <span>{l}</span>
              </a>
            );
          })}

          {/* More Dropdown (Education, Achievements, Certifications) */}
          <MoreDropdown activeSection={activeSection} onNavigate={handleNavClick} />

          {/* Contact Link */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className={`relative px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 rounded-lg ${
              activeSection === 'contact'
                ? 'text-slate-900 bg-slate-100 dark:text-white dark:bg-white/[0.08]'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 dark:text-[#9c9c9d] dark:hover:text-white dark:hover:bg-white/[0.04]'
            }`}
          >
            Contact
          </a>
        </div>

        {/* Right: Actions (Command Palette, Theme, Socials, Mist Download Button) */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2.5 shrink-0">
          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <CommandPaletteButton />
            <ThemeToggle />
            <SocialLinks />
            <CvButton />
          </div>

          {/* Mobile / Tablet toggle actions (< lg) */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <CommandPaletteButton />
            <ThemeToggle />
            <button
              className="relative w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-[#2f3031] bg-slate-100 dark:bg-[#111214] text-slate-700 dark:text-[#e6e6e6] hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-[#454647] cursor-pointer transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <span className="block w-4 h-[1.5px] bg-current rounded-full" />
              <span className="block w-3.5 h-[1.5px] bg-current rounded-full self-start ml-2 opacity-80" />
              <span className="block w-4 h-[1.5px] bg-current rounded-full" />
            </button>
          </div>
        </div>
      </nav>
    </div>

    {/* Fullscreen Mobile Menu Overlay - OUTSIDE <nav> so <nav> stays strictly 56px and never blurs the landing page */}
    {mobileOpen && (
      <div
        className="fixed inset-0 z-[60] bg-white/95 dark:bg-[#040506]/95 backdrop-blur-2xl flex flex-col lg:hidden animate-fade-in"
        style={{ animationDuration: '180ms' }}
      >
        {/* Mobile Header with Logo & single Cross (✕) button */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center text-lg font-medium tracking-tight text-slate-900 dark:text-white"
          >
            <span className="w-5 h-5 rounded-[5px] bg-[#ff6363] mr-2.5 flex items-center justify-center shadow-[0_0_12px_rgba(255,99,99,0.5)]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#040506" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="20" x2="20" y2="4" />
                <polyline points="15 4 20 4 20 9" />
              </svg>
            </span>
            {personal.logo}<span className="text-[#ff6363]">.</span>
          </a>

          {/* Single Cross icon */}
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-white transition-all duration-200 cursor-pointer"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Links list */}
        <div className="flex-1 flex flex-col px-6 sm:px-8 py-6 overflow-y-auto justify-between">
          <div className="flex flex-col gap-2.5">
            {allLinks.map((l) => {
              const sectionId = l.toLowerCase();
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={l}
                  href={`#${sectionId}`}
                  onClick={(e) => handleNavClick(e, sectionId)}
                  className={`text-xl font-bold tracking-tight uppercase transition-colors duration-150 flex items-center justify-between py-2 ${
                    isActive
                      ? 'text-slate-900 pl-3 border-l-2 border-slate-900 dark:text-white dark:border-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#9c9c9d] dark:hover:text-white'
                  }`}
                >
                  <span>{l}</span>
                  {isActive && (
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-white/80">
                      Active
                    </span>
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile bottom actions */}
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-[#6a6b6c] font-medium">Appearance & Socials</span>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <SocialLinks />
              </div>
            </div>
            <MobileCv onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      </div>
    )}
    </>
  );
}