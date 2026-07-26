import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { YouTubeSection } from './components/YouTubeSection';
import { GitHubStats } from './components/GitHubStats';
import { DevQuotes } from './components/DevQuotes';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { TerminalModal } from './components/TerminalModal';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light' | 'cyber'>('dark');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  return (
    <div
      className={`min-h-screen font-sans selection:bg-cyan-500 selection:text-slate-950 transition-colors duration-300 ${
        theme === 'light'
          ? 'bg-slate-50 text-slate-900'
          : theme === 'cyber'
          ? 'bg-slate-950 text-slate-100'
          : 'bg-slate-950 text-slate-100'
      }`}
    >
      {/* Background Subtle Gradient Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute -top-40 -left-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${
          theme === 'cyber' ? 'bg-cyan-500' : 'bg-indigo-600'
        }`} />
        <div className={`absolute top-1/3 -right-40 w-96 h-96 rounded-full blur-3xl opacity-15 ${
          theme === 'cyber' ? 'bg-fuchsia-600' : 'bg-purple-600'
        }`} />
        <div className={`absolute -bottom-40 left-1/3 w-96 h-96 rounded-full blur-3xl opacity-15 ${
          theme === 'cyber' ? 'bg-emerald-500' : 'bg-blue-600'
        }`} />
      </div>

      <div className="relative z-10">
        <Header
          onOpenTerminal={() => setIsTerminalOpen(true)}
          theme={theme}
          setTheme={setTheme}
        />

        <main id="main-content">
          <Hero
            onOpenTerminal={() => setIsTerminalOpen(true)}
            theme={theme}
          />

          <About theme={theme} />

          <TechStack theme={theme} />

          <Projects theme={theme} />

          <YouTubeSection theme={theme} />

          <GitHubStats theme={theme} />

          <DevQuotes theme={theme} />

          <Contact theme={theme} />
        </main>

        <Footer theme={theme} />

        <TerminalModal
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
        />
      </div>
    </div>
  );
}

