import { useState, useEffect, lazy, Suspense } from 'react';
import RaycastBackground from './components/RaycastBackground';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';
import ErrorBoundary from './components/ErrorBoundary';
import CommandPalette from './components/CommandPalette';
import { sound } from './services/sound';

// Code-split heavy interactive assistants to accelerate initial page load
const Chatbot = lazy(() => import('./components/Chatbot'));
const ArchitectureModal = lazy(() => import('./components/ArchitectureModal'));

export default function App() {
  const [loading, setLoading] = useState(true);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [selectedArchProject, setSelectedArchProject] = useState(null);

  // Prevent scroll while initial quick intro OR command palette is active
  useEffect(() => {
    if (loading || commandPaletteOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [loading, commandPaletteOpen]);

  // Handle route / hash navigation on initial refresh or URL change
  useEffect(() => {
    if (loading) return;

    const scrollToRouteTarget = (smooth = true) => {
      let targetId = window.location.hash ? window.location.hash.replace(/^#/, '') : '';
      if (!targetId && window.location.pathname && window.location.pathname !== '/') {
        targetId = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      }

      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          // Immediately reveal components in that section
          el.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right, .reveal-scale, .char-stagger')
            .forEach((child) => child.classList.add('revealed'));

          setTimeout(() => {
            el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
          }, 60);
        }
      }
    };

    // Execute immediately on initial load after loader finishes
    scrollToRouteTarget(false);

    const handleHashChange = () => scrollToRouteTarget(true);
    const handlePopState = () => scrollToRouteTarget(true);

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [loading]);

  // Listen for open-command-palette global event
  useEffect(() => {
    const handleOpenPalette = () => setCommandPaletteOpen(true);
    window.addEventListener('open-command-palette', handleOpenPalette);
    return () => window.removeEventListener('open-command-palette', handleOpenPalette);
  }, []);

  // Subtle tactile feedback on button and interactive element clicks
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const target = e.target.closest('button, .btn-primary, .btn-outline, [role="button"]');
      if (target) {
        sound.playClick();
      }
    };

    window.addEventListener('click', handleGlobalClick, { capture: true, passive: true });
    return () => window.removeEventListener('click', handleGlobalClick, { capture: true });
  }, []);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen bg-obsidian text-pearl selection:bg-[#ff6363]/30 selection:text-pearl transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10005] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#ff6363] focus:text-[#040506] focus:font-medium focus:text-xs focus:shadow-xl"
        >
          Skip to main content
        </a>
        {loading && <Loader onComplete={() => setLoading(false)} />}
        
        {/* Raycast Deep-Space & Coral Neon Command Center Background */}
        <RaycastBackground />
        <CustomCursor />
        <ScrollProgress />

        <Navbar />
        <main id="main-content">
          <Hero />
          <div className="line-decoration max-w-4xl mx-auto" />
          <About />
          <div className="line-decoration max-w-4xl mx-auto" />
          <Skills />
          <div className="line-decoration max-w-4xl mx-auto" />
          <Projects onSelectProject={(title) => setSelectedArchProject(title)} />
          <div className="line-decoration max-w-4xl mx-auto" />
          <Experience />
          <div className="line-decoration max-w-4xl mx-auto" />
          <Education />
          <div className="line-decoration max-w-4xl mx-auto" />
          <Achievements />
          <div className="line-decoration max-w-4xl mx-auto" />
          <Certifications />
          <div className="line-decoration max-w-4xl mx-auto" />
          <Contact />
        </main>
        <Footer />

        {/* Global Command Palette */}
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
          onSelectProject={(title) => setSelectedArchProject(title)}
        />

        {/* Global Architecture Deep Dive Modal */}
        {selectedArchProject && (
          <Suspense fallback={null}>
            <ArchitectureModal
              projectTitle={selectedArchProject}
              isOpen={Boolean(selectedArchProject)}
              onClose={() => setSelectedArchProject(null)}
              onSelectProject={(title) => setSelectedArchProject(title)}
            />
          </Suspense>
        )}

        {/* Code-split Gemini AI Chatbot */}
        <Suspense fallback={null}>
          <Chatbot />
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}
