import React, { useState, useEffect } from 'react';
import { Terminal, Moon, Sun, Sparkles, Clock, MapPin, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeaderProps {
  onOpenTerminal: () => void;
  theme: 'dark' | 'light' | 'cyber';
  setTheme: (theme: 'dark' | 'light' | 'cyber') => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenTerminal, theme, setTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [nepalTime, setNepalTime] = useState<string>('');

  // Update Nepal Time (UTC +5:45)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // UTC time + 5h 45m
      const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
      const nepalOffset = (5 * 60 + 45) * 60000;
      const nepalDate = new Date(utcTime + nepalOffset);
      
      setNepalTime(nepalDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Tech Stack', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'YouTube', href: '#youtube' },
    { name: 'GitHub Stats', href: '#github-stats' },
    { name: 'Contact', href: '#contact' },
  ];

  const cycleTheme = () => {
    if (theme === 'dark') setTheme('light');
    else if (theme === 'light') setTheme('cyber');
    else setTheme('dark');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? theme === 'light'
            ? 'bg-white/85 backdrop-blur-md border-b border-slate-200 shadow-sm'
            : theme === 'cyber'
            ? 'bg-slate-950/90 backdrop-blur-md border-b border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
            : 'bg-slate-900/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo / Name */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            id="brand-logo-link"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg transition-transform group-hover:scale-105 ${
              theme === 'cyber'
                ? 'bg-gradient-to-tr from-cyan-500 to-fuchsia-500 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.5)]'
                : 'bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 text-white shadow-md'
            }`}>
              BA
            </div>
            <div className="flex flex-col">
              <span className={`font-bold tracking-tight text-base sm:text-lg ${
                theme === 'light' ? 'text-slate-900' : 'text-white'
              }`}>
                {PROFILE.name}
              </span>
              <span className={`text-xs flex items-center gap-1 ${
                theme === 'light' ? 'text-slate-500' : 'text-slate-400'
              }`}>
                <MapPin className="w-3 h-3 text-red-500 inline" /> Nepal 🇳🇵
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  theme === 'light'
                    ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    : theme === 'cyber'
                    ? 'text-cyan-300/80 hover:text-cyan-200 hover:bg-cyan-950/40'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Bar: Nepal Clock + Terminal Button + Theme Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Live Nepal Time Badge */}
            <div className={`hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono border ${
              theme === 'light'
                ? 'bg-slate-100 border-slate-200 text-slate-700'
                : 'bg-slate-800/60 border-slate-700/80 text-cyan-300'
            }`}>
              <Clock className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>NPT: {nepalTime || '00:00 AM'}</span>
            </div>

            {/* CLI Terminal Resume Button */}
            <button
              onClick={onOpenTerminal}
              id="terminal-modal-trigger"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 ${
                theme === 'cyber'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/40 hover:bg-cyan-500/20 hover:border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                  : 'bg-slate-800 text-emerald-400 border border-slate-700 hover:bg-slate-700 hover:border-emerald-500/50'
              }`}
              title="Open Resume CLI Terminal"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Resume</span> CLI
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={cycleTheme}
              id="theme-toggle-btn"
              className={`p-2 rounded-lg text-xs transition-colors border ${
                theme === 'light'
                  ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                  : theme === 'cyber'
                  ? 'bg-cyan-950/50 border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/50'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
              title={`Current Theme: ${theme.toUpperCase()} - Click to switch`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : theme === 'light' ? (
                <Moon className="w-4 h-4 text-indigo-600" />
              ) : (
                <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg md:hidden ${
                theme === 'light' ? 'text-slate-700' : 'text-slate-200'
              }`}
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-b px-4 py-4 space-y-2 ${
          theme === 'light'
            ? 'bg-white border-slate-200 text-slate-800'
            : 'bg-slate-900 border-slate-800 text-slate-200'
        }`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-indigo-600/10"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-700/40 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Nepal Time: {nepalTime}</span>
            <span className="text-emerald-400">@Bibek-Adhikari</span>
          </div>
        </div>
      )}
    </header>
  );
};
