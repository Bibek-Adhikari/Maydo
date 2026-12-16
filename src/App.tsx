import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { YouTubeSection } from './components/YouTubeSection';
import { GitHubStats } from './components/GitHubStats';
import { DevQuotes } from './components/DevQuotes';
import { Contact } from './components/Contact';
import { Services, Philosophy } from './components/Services';
import { Footer } from './components/Footer';
import { TerminalModal } from './components/TerminalModal';
import { FigmaShell, Frame } from './components/figma';
import { DesignProvider, useDesign } from './components/designStore';
import { useReveal, cx, type Theme, type SiteMode } from './components/ui';
import { HIRE_ROLES, type HireRole } from './components/hireRole';
import { PROFILE } from './data/portfolioData';

function ScrollProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setW(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 transition-[width] duration-150"
        style={{ width: `${w}%` }}
      />
    </div>
  );
}

/** One-tap hiring filter. Filters Work + Stack instantly. */
function HireFilterBar({ role, setRole, light }: { role: HireRole; setRole: (r: HireRole) => void; light: boolean }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-2 mb-2">
      <div
        className={cx(
          'reveal flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border px-3 py-2.5 w-fit mx-auto',
          light ? 'bg-white border-slate-200 shadow-sm' : 'bg-white/[0.03] border-white/10'
        )}
        role="group"
        aria-label="Filter portfolio by hiring need"
      >
        <span className={cx('font-mono text-[11px] font-bold uppercase tracking-[0.12em] px-1', light ? 'text-slate-500' : 'text-slate-500')}>
          I&apos;m hiring for
        </span>
        {HIRE_ROLES.map((r) => (
          <button
            key={r.id}
            onClick={() => setRole(r.id)}
            aria-pressed={role === r.id}
            title={r.hint}
            className={cx(
              'px-3.5 py-1.5 rounded-full text-[12.5px] font-bold transition-all',
              role === r.id
                ? 'bg-slate-950 text-white shadow dark:bg-white dark:text-slate-950'
                : light
                  ? 'text-slate-600 hover:bg-slate-100'
                  : 'text-slate-400 hover:bg-white/[0.07] hover:text-white'
            )}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Sticky mobile hire bar: 30-second path to Work + Email. */
function StickyHireBar({ light, mode }: { light: boolean; mode: SiteMode }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let contactVisible = false;
    const onScroll = () => {
      setShow(window.scrollY > 650 && !contactVisible);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const contact = document.getElementById('contact');
    let obs: IntersectionObserver | null = null;
    if (contact && 'IntersectionObserver' in window) {
      obs = new IntersectionObserver(
        (entries) => {
          contactVisible = entries[0]?.isIntersecting ?? false;
          onScroll();
        },
        { threshold: 0.15 }
      );
      obs.observe(contact);
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      obs?.disconnect();
    };
  }, [mode]);

  if (!show) return null;
  return (
    <div className={cx('fixed left-3 right-3 z-40 md:hidden', mode === 'figma' ? 'bottom-12' : 'bottom-3')}>
      <div
        className={cx(
          'flex gap-2 rounded-2xl border p-2 shadow-2xl backdrop-blur-xl',
          light ? 'bg-white/95 border-slate-200' : 'bg-[#0b1220]/95 border-white/10'
        )}
      >
        <a
          href="#projects"
          className="flex-1 px-4 py-3 rounded-xl text-[13px] font-bold text-center text-[#06121f] bg-gradient-to-r from-cyan-300 to-sky-400"
        >
          View work
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          className={cx(
            'flex-1 px-4 py-3 rounded-xl text-[13px] font-bold text-center border',
            light ? 'border-slate-200 text-slate-900' : 'border-white/15 text-white'
          )}
        >
          Email me
        </a>
      </div>
    </div>
  );
}

function Shell() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('ba-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [hireRole, setHireRole] = useState<HireRole>('all');
  const [mode, setMode] = useState<SiteMode>('site');
  const { isHidden } = useDesign();

  useEffect(() => {
    window.localStorage.setItem('ba-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  // Cmd/Ctrl+K opens terminal, Esc closes (handled in modal too)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsTerminalOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useReveal([mode]);

  const toggleMode = () => {
    setMode((m) => (m === 'site' ? 'figma' : 'site'));
    window.scrollTo({ top: 0 });
  };

  const light = theme === 'light';
  const show = (id: string) => !isHidden(id);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${light ? 'bg-[#f6f7fb] text-slate-900' : 'bg-[#070b14] text-slate-200'}`}>
      <a
        href="#main-content"
        className="skip-link px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 text-sm font-semibold"
      >
        Skip to content
      </a>

      {mode === 'site' ? (
        <div className="relative">
          <ScrollProgress />

          {/* Ambient background — single system: grid + aurora */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
            {light ? (
              <>
                <div className="absolute inset-0 bg-grid-light mask-fade-y" />
                <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full blur-3xl opacity-40 bg-gradient-to-r from-cyan-200 via-sky-200 to-violet-200" />
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-grid mask-fade-y opacity-80" />
                <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[820px] h-[460px] rounded-[100%] blur-3xl opacity-30 bg-[radial-gradient(closest-side,#0ea5e9,#6366f1,transparent)]" />
                <div className="absolute top-[38%] -left-40 w-[420px] h-[420px] rounded-full blur-3xl opacity-[0.13] bg-cyan-500" />
                <div className="absolute top-[62%] -right-40 w-[460px] h-[460px] rounded-full blur-3xl opacity-[0.12] bg-violet-600" />
              </>
            )}
          </div>

          <div className="relative z-10">
            <Header
              onOpenTerminal={() => setIsTerminalOpen(true)}
              theme={theme}
              setTheme={setTheme}
              mode={mode}
              onToggleMode={toggleMode}
            />

            <main id="main-content">
              {show('hero') && <Hero onOpenTerminal={() => setIsTerminalOpen(true)} theme={theme} />}
              {show('projects') && (
                <>
                  <HireFilterBar role={hireRole} setRole={setHireRole} light={light} />
                  <Projects theme={theme} hireRole={hireRole} />
                </>
              )}
              {show('about') && <About theme={theme} />}
              {show('skills') && <TechStack theme={theme} hireRole={hireRole} />}
              {show('services') && <Services theme={theme} />}
              {show('philosophy') && <Philosophy theme={theme} />}
              {show('youtube') && <YouTubeSection theme={theme} />}
              {show('github-stats') && <GitHubStats theme={theme} />}
              {show('dev-quotes') && <DevQuotes theme={theme} />}
              {show('contact') && <Contact theme={theme} />}
            </main>

            {show('footer') && <Footer theme={theme} />}
          </div>
        </div>
      ) : (
        <div className={light ? 'bg-[#e9eaee]' : 'bg-[#1e1e1e]'}>
          <FigmaShell theme={theme} setTheme={setTheme} onOpenTerminal={() => setIsTerminalOpen(true)} onExit={toggleMode} light={light}>
            {({ selected, select }) => (
              <main id="main-content">
                {show('hero') && (
                  <Frame id="hero" selected={selected === 'hero'} onSelect={select} light={light}>
                    <Hero onOpenTerminal={() => setIsTerminalOpen(true)} theme={theme} />
                  </Frame>
                )}
                {show('projects') && (
                  <Frame id="projects" selected={selected === 'projects'} onSelect={select} light={light}>
                    <HireFilterBar role={hireRole} setRole={setHireRole} light={light} />
                    <Projects theme={theme} hireRole={hireRole} />
                  </Frame>
                )}
                {show('about') && (
                  <Frame id="about" selected={selected === 'about'} onSelect={select} light={light}>
                    <About theme={theme} />
                  </Frame>
                )}
                {show('skills') && (
                  <Frame id="skills" selected={selected === 'skills'} onSelect={select} light={light}>
                    <TechStack theme={theme} hireRole={hireRole} />
                  </Frame>
                )}
                {show('services') && (
                  <Frame id="services" selected={selected === 'services'} onSelect={select} light={light}>
                    <Services theme={theme} />
                  </Frame>
                )}
                {show('philosophy') && (
                  <Frame id="philosophy" selected={selected === 'philosophy'} onSelect={select} light={light}>
                    <Philosophy theme={theme} />
                  </Frame>
                )}
                {show('youtube') && (
                  <Frame id="youtube" selected={selected === 'youtube'} onSelect={select} light={light}>
                    <YouTubeSection theme={theme} />
                  </Frame>
                )}
                {show('github-stats') && (
                  <Frame id="github-stats" selected={selected === 'github-stats'} onSelect={select} light={light}>
                    <GitHubStats theme={theme} />
                  </Frame>
                )}
                {show('dev-quotes') && (
                  <Frame id="dev-quotes" selected={selected === 'dev-quotes'} onSelect={select} light={light}>
                    <DevQuotes theme={theme} />
                  </Frame>
                )}
                {show('contact') && (
                  <Frame id="contact" selected={selected === 'contact'} onSelect={select} light={light}>
                    <Contact theme={theme} />
                  </Frame>
                )}
                {show('footer') && (
                  <Frame id="footer" selected={selected === 'footer'} onSelect={select} light={light}>
                    <Footer theme={theme} />
                  </Frame>
                )}
              </main>
            )}
          </FigmaShell>
        </div>
      )}

      <StickyHireBar light={light} mode={mode} />

      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <DesignProvider>
      <Shell />
    </DesignProvider>
  );
}
