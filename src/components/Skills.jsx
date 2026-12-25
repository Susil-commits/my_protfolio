import { useState, useEffect, useRef } from 'react';
import { skills } from '../data/portfolio';
import SpotlightCard from './SpotlightCard';
import TechPill from './TechPill';

const SKILL_APPLICATIONS = {
  'Distributed & AI': {
    lead: 'High-Frequency Streaming, Reinforcement Learning & Socratic AI Systems',
    projects: [
      { name: 'APEX', desc: '60Hz Kafka telemetry partition routing, BullMQ async rollouts, Safe RL ActionMaskGuardrail' },
      { name: 'Veritas', desc: 'LangGraph multi-agent Socratic inquiry, Gemini vision scratchpad OCR, Bayesian Knowledge Tracing (BKT)' },
    ],
  },
  'Cloud & DevOps': {
    lead: 'Industrial ML Observability, Telemetry Drift & CI/CD Pipelines',
    projects: [
      { name: 'Predictive Maintenance', desc: 'Platt sigmoid calibration, SHAP TreeExplainer attributions, PSI data drift monitoring' },
      { name: 'Prometheus & Docker', desc: 'Pre-configured Grafana metrics, containerized microservices, and automated GitHub Actions CI' },
    ],
  },
  'Backend & Data': {
    lead: 'High-Concurrency Go 1.24 Cores, Kafka Streaming & Compound Indexing',
    projects: [
      { name: 'MyMate & Left2Serve', desc: 'Compiled Go 1.24 (Gin) backends: 19.4K req/sec (3.6x throughput), Kafka event stream & PostgreSQL B-tree (96.4% latency drop)' },
      { name: 'Veritas & FaRm', desc: 'Supabase pgvector 768-dim embeddings with RLS and MongoDB compound indexing cutting query latency by 95%' },
    ],
  },
  'Frontend & Languages': {
    lead: 'Reactive UIs, WebGL 3D Digital Twins & Interactive Dashboards',
    projects: [
      { name: 'APEX HUD', desc: 'Three.js 60FPS WebGL telemetry digital twin HUD & WebXR virtual cockpit' },
      { name: 'Veritas & PMS UIs', desc: 'React 19, TypeScript, interactive CCSS mastery radar charts, and real-time sensor dashboards' },
    ],
  },
};

const CATEGORY_META = {
  'Distributed & AI': {
    color: 'text-[#ff6363]',
    bg: 'bg-rose-50 dark:bg-[#ff6363]/10 border-rose-200/70 dark:border-[#ff6363]/25',
    ring: 'ring-1 ring-[#ff6363]/45',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  'Cloud & DevOps': {
    color: 'text-[#63a1ff]',
    bg: 'bg-blue-50 dark:bg-[#63a1ff]/10 border-blue-200/70 dark:border-[#63a1ff]/25',
    ring: 'ring-1 ring-[#63a1ff]/45',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
  'Backend & Data': {
    color: 'text-[#59d499]',
    bg: 'bg-emerald-50 dark:bg-[#59d499]/10 border-emerald-200/70 dark:border-[#59d499]/25',
    ring: 'ring-1 ring-[#59d499]/45',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    ),
  },
  'Frontend & Languages': {
    color: 'text-amber-500 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-400/10 border-amber-200/70 dark:border-amber-400/25',
    ring: 'ring-1 ring-amber-400/45',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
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
    <section ref={sectionRef} id="skills" className="relative py-32 px-6 overflow-hidden">
      <div className="ambient-glow ambient-glow-white w-[400px] h-[400px] -bottom-10 left-1/3 opacity-10 animate-glow-pulse" />
      <div className="ambient-glow ambient-glow-white w-[200px] h-[200px] top-10 right-1/4 opacity-5 animate-float-slow" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="reveal-on-scroll section-badge mb-4 inline-flex">
            Skills & Engineering Tooling
          </span>
          <h2 className="reveal-on-scroll section-title text-pearl mt-4 text-glow-accent">
            Technologies & <span className="text-gradient-animated">Systems Mastery</span>
          </h2>
          <p className="reveal-on-scroll text-mist mt-4 max-w-xl mx-auto text-sm">
            Core technologies, distributed systems tools, and AI frameworks applied across 6 production platforms.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {skills.map((group, i) => {
            const isSelected = activeCategory === group.category;
            const meta = CATEGORY_META[group.category] || {
              color: 'text-[#ff6363]',
              bg: 'bg-slate-100 dark:bg-white/[0.05] border-slate-200 dark:border-white/10',
              ring: 'ring-1 ring-[#ff6363]/40',
              icon: group.icon,
            };
            return (
              <SpotlightCard
                key={group.category}
                onClick={() => setActiveCategory(isSelected ? null : group.category)}
                className={`reveal-scale card-morph-border p-6 group cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? `${meta.ring} bg-slate-50 dark:bg-[#0d0e12] shadow-xl`
                    : 'hover:border-slate-300 dark:hover:border-white/20'
                }`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div>
                  {/* Icon & Count */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${meta.bg} ${meta.color}`}>
                      {meta.icon}
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-500 dark:text-[#9c9c9d] transition-colors duration-200">
                      {group.items.length} Tools
                    </span>
                  </div>

                  <h3 className="text-slate-900 dark:text-white font-medium text-base sm:text-lg mb-3.5 tracking-tight transition-colors duration-200">
                    {group.category}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {group.items.map((item) => (
                      <TechPill key={item} name={item} compact />
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200 dark:border-white/[0.07] flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-[#6a6b6c] group-hover:text-slate-800 dark:group-hover:text-[#e6e6e6] transition-colors duration-200">
                  <span>{isSelected ? 'Hide Scope' : 'Production Scope'}</span>
                  <span className={`transition-transform duration-200 ${isSelected ? 'text-[#ff6363]' : 'group-hover:translate-x-0.5'}`}>
                    {isSelected ? '↑' : '→'}
                  </span>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Selected Category Production Scope Drawer */}
        {activeCategory && SKILL_APPLICATIONS[activeCategory] && (
          <div className="relative overflow-hidden p-6 rounded-2xl border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#07080a] animate-fade-in space-y-4 shadow-xl dark:shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff6363]/55 to-transparent" />
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/[0.07]">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-[#ff6363]/10 border border-rose-200/70 dark:border-[#ff6363]/25 text-[#ff6363]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6363] animate-pulse" />
                  Production Impact
                </span>
                <h4 className="text-sm font-medium text-slate-900 dark:text-white">{activeCategory}</h4>
              </div>
              <button
                onClick={() => setActiveCategory(null)}
                className="text-xs px-2.5 py-1 rounded-md border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.03] text-slate-500 hover:text-slate-900 dark:text-[#9c9c9d] dark:hover:text-white cursor-pointer font-mono transition-colors"
              >
                ✕ Close
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9c9c9d] leading-relaxed">
              {SKILL_APPLICATIONS[activeCategory].lead}
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              {SKILL_APPLICATIONS[activeCategory].projects.map((pr) => (
                <div key={pr.name} className="p-4 rounded-xl border border-slate-200 dark:border-white/[0.07] bg-slate-50/80 dark:bg-white/[0.025] space-y-1.5">
                  <span className="text-xs font-semibold text-slate-900 dark:text-white font-mono flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#63a1ff]" />
                    {pr.name}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-[#9c9c9d] leading-relaxed">
                    {pr.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}