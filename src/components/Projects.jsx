import { useState } from 'react';
import { projects } from '../data/portfolio';
import SpotlightCard from './SpotlightCard';
import TechPill from './TechPill';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const DeployIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const GithubIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const BlueprintIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="21" x2="9" y2="9" />
  </svg>
);

function LiveProjectButton({ project }) {
  const [clicked, setClicked] = useState(false);

  const handleClick = (e) => {
    if (!project.deployed || !project.link) {
      e.preventDefault();
      setClicked(true);
      setTimeout(() => setClicked(false), 2400);
    }
  };

  if (project.deployed && project.link) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Live Demo for ${project.title}`}
        title={`Visit live demo for ${project.title}`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-800 dark:text-white hover:text-[#ff6363] dark:hover:text-[#ff6363] transition-colors duration-200 group/link"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#ff6363] animate-pulse" />
        {DeployIcon}
        <span>Live Demo</span>
      </a>
    );
  }

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={handleClick}
        aria-label={`${project.title} live deployment is work in progress`}
        title="Live Deployment: Work in Progress"
        className="relative inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-[#9c9c9d] dark:hover:text-white transition-all duration-200 group/wip cursor-pointer py-0.5"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-[#6a6b6c]" />
        {DeployIcon}
        <span className="group-hover/wip:hidden transition-all">Live Demo</span>
        <span className="hidden group-hover/wip:inline-flex items-center gap-1 font-medium text-slate-700 dark:text-[#9c9c9d] transition-all">
          <span>🚧</span> Work in Progress
        </span>
      </button>

      {/* Click feedback popup */}
      {clicked && (
        <div className="absolute bottom-full left-0 mb-2 px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#07080a] border border-slate-200 dark:border-[#2f3031] text-[11px] font-medium text-slate-900 dark:text-white shadow-xl dark:shadow-2xl backdrop-blur-xl whitespace-nowrap animate-fade-in z-30 flex items-center gap-1.5">
          <span>🚧</span>
          <span>Work in Progress — Deployment coming soon!</span>
        </div>
      )}
    </div>
  );
}

function ProjectLink({ url, label, icon }) {
  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 dark:text-[#9c9c9d] dark:hover:text-white transition-colors duration-200"
      >
        {icon}
        <span>{label}</span>
      </a>
    );
  }
  return (
    <span
      aria-label={`${label} (coming soon)`}
      title={`${label} (coming soon)`}
      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-[#6a6b6c] cursor-not-allowed"
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </span>
  );
}

const PROJECT_META = {
  APEX: {
    accentBar: 'via-[#ff6363]/70',
    iconBg: 'bg-rose-50 dark:bg-[#ff6363]/10 border-rose-200/70 dark:border-[#ff6363]/25 text-[#ff6363]',
    metric: '0.0245ms p99 · 172/172 tests',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  Veritas: {
    accentBar: 'via-[#63a1ff]/70',
    iconBg: 'bg-blue-50 dark:bg-[#63a1ff]/10 border-blue-200/70 dark:border-[#63a1ff]/25 text-[#63a1ff]',
    metric: '10 CCSS · BKT + pgvector',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  'Predictive Maintenance System': {
    accentBar: 'via-amber-400/70',
    iconBg: 'bg-amber-50 dark:bg-amber-400/10 border-amber-200/70 dark:border-amber-400/25 text-amber-500 dark:text-amber-400',
    metric: '-62.9% Brier error · SHAP + PSI',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  FaRm: {
    accentBar: 'via-[#59d499]/70',
    iconBg: 'bg-emerald-50 dark:bg-[#59d499]/10 border-emerald-200/70 dark:border-[#59d499]/25 text-[#59d499]',
    metric: '240ms → 12ms (-95%) · 200 VU',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  Left2Serve: {
    accentBar: 'via-orange-400/70',
    iconBg: 'bg-orange-50 dark:bg-orange-400/10 border-orange-200/70 dark:border-orange-400/25 text-orange-500 dark:text-orange-400',
    metric: '340ms → 12ms (-96.4%) · Go 1.24',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  MyMate: {
    accentBar: 'via-indigo-400/70',
    iconBg: 'bg-indigo-50 dark:bg-indigo-400/10 border-indigo-200/70 dark:border-indigo-400/25 text-indigo-500 dark:text-indigo-400',
    metric: '19.4K RPS · 8.4ms p99 · 21MB',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="13" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="7" x2="6.01" y2="7" />
        <line x1="6" y1="17" x2="6.01" y2="17" />
      </svg>
    ),
  },
};

const CATEGORIES = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

const POPULAR_TAGS = ['Go', 'Kafka', 'Next.js', 'PyTorch', 'LangGraph', 'XGBoost', 'PostgreSQL', 'MongoDB'];

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTag, setSearchTag] = useState('');
  const sectionRef = useIntersectionObserver();

  const filteredProjects = projects.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    if (!matchesCategory) return false;

    if (!searchTag.trim()) return true;
    const query = searchTag.toLowerCase().trim();
    return (
      p.title.toLowerCase().includes(query) ||
      p.subtitle.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tags.some((t) => t.toLowerCase().includes(query))
    );
  });

  return (
    <section ref={sectionRef} id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="ambient-glow ambient-glow-accent1 w-[500px] h-[500px] top-20 -right-20 opacity-15 animate-glow-pulse" />
      <div className="ambient-glow ambient-glow-accent2 w-[250px] h-[250px] bottom-20 left-10 opacity-10 animate-float-slow" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="reveal-on-scroll section-badge mb-4 inline-flex">
            Featured Engineering
          </span>
          <h2 className="reveal-on-scroll section-title text-pearl mt-4 text-glow-accent">
            Selected <span className="text-gradient-accent">Platforms & Systems</span>
          </h2>
          <p className="reveal-on-scroll text-mist mt-4 max-w-2xl mx-auto text-sm">
            Autonomous AI digital twins, distributed streaming pipelines, cloud-native continuous delivery controllers, and high-throughput web architectures built end-to-end.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="reveal-on-scroll flex flex-wrap items-center justify-center gap-2 mb-6">
          {CATEGORIES.map((cat) => {
            const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-[#e6e6e6] dark:text-[#111214] font-medium shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 dark:text-[#9c9c9d] dark:hover:text-white dark:bg-[#111214] dark:hover:bg-[#1b1c1e] dark:border-[#1b1c1e]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-white/20 text-white dark:bg-[#111214]/15 dark:text-[#111214] font-semibold' : 'bg-slate-200/70 text-slate-600 dark:bg-[#1b1c1e] dark:text-[#6a6b6c]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tag Search Input & Quick Tag Filter Bar */}
        <div className="reveal-on-scroll max-w-xl mx-auto mb-12 space-y-3">
          <div className="relative">
            <input
              type="text"
              value={searchTag}
              onChange={(e) => setSearchTag(e.target.value)}
              placeholder="Search by technology (e.g. Kafka, PyTorch, LangGraph, PostgreSQL)..."
              className="input-field !pl-10 !pr-9 !py-2.5 !rounded-xl !text-xs sm:!text-sm"
            />
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            {searchTag && (
              <button
                onClick={() => setSearchTag('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate hover:text-pearl cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px]">
            <span className="text-slate font-mono mr-1">Quick Tags:</span>
            {POPULAR_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSearchTag(searchTag.toLowerCase() === tag.toLowerCase() ? '' : tag)}
                className={`px-2.5 py-1 rounded-md border font-mono transition-all duration-200 cursor-pointer ${
                  searchTag.toLowerCase() === tag.toLowerCase()
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#ff6363] dark:text-[#040506] dark:border-[#ff6363] font-semibold'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 dark:bg-white/[0.025] dark:border-white/[0.08] dark:text-[#9c9c9d] dark:hover:text-white dark:hover:border-white/20'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>

          <p className="text-center text-[11px] font-mono text-slate-500 dark:text-[#6a6b6c]">
            Showing <span className="text-slate-900 dark:text-white font-medium">{filteredProjects.length}</span> of {projects.length} platforms
          </p>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="p-12 text-center border border-slate-200 dark:border-white/[0.08] rounded-2xl bg-slate-50 dark:bg-white/[0.02] space-y-3">
            <p className="text-slate-600 dark:text-[#9c9c9d] text-sm">
              No projects found matching <span className="font-mono text-slate-900 dark:text-white">&quot;{searchTag}&quot;</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTag('');
                setActiveCategory('All');
              }}
              className="btn-outline !py-1.5 !px-3.5 !text-xs"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => {
            const meta = PROJECT_META[project.title] || {
              accentBar: 'via-[#ff6363]/70',
              iconBg: 'bg-slate-100 dark:bg-white/[0.06] border-slate-200 dark:border-white/10 text-slate-700 dark:text-white',
              metric: null,
              icon: project.icon,
            };

            return (
              <SpotlightCard
                key={project.title}
                className="reveal-scale card-premium p-6 sm:p-7 group relative overflow-hidden flex flex-col justify-between rounded-2xl"
                style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
              >
                {/* Top Domain Accent Hairline */}
                <div className={`absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent ${meta.accentBar} to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative z-10 tilt-pop flex-1 flex flex-col">
                  {/* Non-overlapping Header Row: Icon Well + Badges */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${meta.iconBg}`}>
                      {meta.icon}
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {!project.deployed && (
                        <span
                          title="Live Deployment: Work in Progress"
                          className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.12em] bg-slate-100 dark:bg-[#111214] text-slate-600 dark:text-[#9c9c9d] rounded-md border border-slate-200 dark:border-white/[0.08] flex items-center gap-1"
                        >
                          <span className="w-1 h-1 rounded-full bg-slate-400 dark:bg-[#6a6b6c]" />
                          WIP
                        </span>
                      )}
                      {project.badge && (
                        <span className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.1em] bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-[#e6e6e6] rounded-md border border-slate-200 dark:border-white/[0.08]">
                          {project.badge}
                        </span>
                      )}
                      {project.highlight && (
                        <span className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.1em] bg-rose-50 dark:bg-[#ff6363]/10 text-[#ff6363] rounded-md border border-rose-200/70 dark:border-[#ff6363]/25">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <h3 className="text-slate-900 dark:text-white font-semibold text-lg tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-slate-500 dark:text-[#6a6b6c] text-xs mt-1 leading-snug">{project.subtitle}</p>
                  </div>

                  {/* Verified Engineering Metric Pill */}
                  {meta.metric && (
                    <div className="mb-3.5 inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-md bg-slate-50 dark:bg-white/[0.035] border border-slate-200/80 dark:border-white/[0.07] text-[10px] font-mono text-slate-700 dark:text-[#d4d4d8]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#59d499]" />
                      <span>{meta.metric}</span>
                    </div>
                  )}

                  <p className="text-slate-600 dark:text-[#9c9c9d] text-xs sm:text-[13px] leading-relaxed mb-5 line-clamp-5 group-hover:text-slate-900 dark:group-hover:text-[#e6e6e6] transition-colors duration-200">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                    {project.tags.slice(0, 7).map((tag) => (
                      <TechPill key={tag} name={tag} compact />
                    ))}
                    {project.tags.length > 7 && (
                      <span
                        title={project.tags.slice(7).join(', ')}
                        className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-500 dark:text-[#6a6b6c]"
                      >
                        +{project.tags.length - 7}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Links & Architecture Deep Dive Trigger */}
                <div className="relative z-10 pt-4 border-t border-slate-200 dark:border-white/[0.07] space-y-2.5">
                  {/* Architecture Deep Dive Button */}
                  <button
                    type="button"
                    onClick={() => onSelectProject?.(project.title)}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 hover:border-slate-300 dark:text-[#e6e6e6] dark:hover:text-white dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:border-white/[0.08] dark:hover:border-white/[0.18] transition-all duration-200 cursor-pointer group/arch"
                  >
                    {BlueprintIcon}
                    <span>System Architecture Deep Dive</span>
                    <span className="text-[#ff6363] transition-transform duration-200 group-hover/arch:translate-x-0.5">→</span>
                  </button>

                  {/* External links */}
                  <div className="flex items-center justify-between px-1">
                    <LiveProjectButton project={project} />
                    <ProjectLink url={project.github} label="Source Code" icon={GithubIcon} />
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
