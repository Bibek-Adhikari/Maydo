import React, { useState, useEffect } from 'react';
import { Terminal, Moon, Sun, Menu, X, MapPin, Frame } from 'lucide-react';
import { cx, type Theme, type SiteMode } from './ui';

interface HeaderProps {
  onOpenTerminal: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  mode: SiteMode;
  onToggleMode: () => void;
}

const NAV = [
  { name: 'Work', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Channel', href: '#youtube' },
  { name: 'Contact', href: '#contact' },
];

function useNepalClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const npt = new Date(utc + (5 * 60 + 45) * 60000);
      setT(
        npt.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return t;
}

function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

export const Header: React.FC<HeaderProps> = ({ onOpenTerminal, theme, setTheme, onToggleMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const npt = useNepalClock();
  const active = useActiveSection();
  const light = theme === 'light';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open ]);

  return (
    <header
      className={cx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? light
            ? 'bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.25)]'
            : 'glass-dark border-b border-white/[0.07] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.8)]'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-[68px]">
          {/* Brand */}
          <a href="#hero" className="flex items-center gap-3 group" aria-label="Back to top — Bibek Adhikari">
            <span className="relative">
              <span className="w-10 h-10 rounded-xl grid place-items-center font-display font-bold text-[15px] text-white bg-gradient-to-br from-cyan-500 via-sky-600 to-violet-600 shadow-lg shadow-cyan-500/25 group-hover:scale-[1.04] transition-transform">
                B.
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#070b14]" title="Available for work" />
            </span>
            <span className="leading-tight">
              <span className={cx('block font-display font-bold tracking-tight text-[17px]', light ? 'text-slate-900' : 'text-white')}>
                Bibek<span className="text-cyan-400">.</span>
              </span>
              <span className={cx('flex items-center gap-1 text-[11px] font-medium', light ? 'text-slate-500' : 'text-slate-400')}>
                <MapPin className="w-3 h-3 text-rose-400" />
                Nepal · NPT {npt || '--:--'}
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full border" aria-label="Primary"
            style={{ borderColor: light ? '#e2e8f0' : 'rgba(255,255,255,0.08)', background: light ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.03)' }}
          >
            {NAV.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={cx(
                  'px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors',
                  active === l.href
                    ? light
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-950'
                    : light
                      ? 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                      : 'text-slate-400 hover:text-white hover:bg-white/10'
                )}
              >
                {l.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenTerminal}
              className={cx(
                'hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-mono font-semibold border transition-all',
                light
                  ? 'bg-slate-900 text-emerald-300 border-slate-900 hover:bg-slate-800'
                  : 'bg-white/[0.04] text-emerald-300 border-white/10 hover:border-emerald-400/40 hover:bg-emerald-400/10'
              )}
              title="Open resume terminal (Ctrl/⌘ + K)"
            >
              <Terminal className="w-3.5 h-3.5" />
              ~/resume
              <kbd className={cx('hidden lg:inline px-1.5 py-0.5 rounded-md text-[10px] border', light ? 'border-white/20 text-white/70' : 'border-white/15 text-slate-400')}>⌘K</kbd>
            </button>

            <button
              onClick={onToggleMode}
              className={cx(
                'hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-bold border transition-all',
                light
                  ? 'bg-[#0D99FF]/10 text-[#0D99FF] border-[#0D99FF]/30 hover:bg-[#0D99FF]/20'
                  : 'bg-[#0D99FF]/10 text-[#6EC1FF] border-[#0D99FF]/40 hover:bg-[#0D99FF]/20'
              )}
              title="Open this portfolio as a Figma canvas"
            >
              <Frame className="w-3.5 h-3.5" />
              Design
            </button>

            <button
              onClick={() => setTheme(light ? 'dark' : 'light')}
              aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
              className={cx(
                'w-9 h-9 grid place-items-center rounded-xl border transition-colors',
                light
                  ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  : 'bg-white/[0.04] border-white/10 text-amber-300 hover:bg-white/10'
              )}
            >
              {light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={cx(
                'md:hidden w-9 h-9 grid place-items-center rounded-xl border',
                light ? 'border-slate-200 text-slate-800' : 'border-white/10 text-slate-200'
              )}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className={cx('md:hidden border-t px-4 pt-3 pb-6', light ? 'bg-white border-slate-200' : 'bg-[#0b1220] border-white/10')}>
          <nav className="grid gap-1" aria-label="Mobile">
            {NAV.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cx(
                  'flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-semibold',
                  light ? 'text-slate-800 hover:bg-slate-100' : 'text-slate-200 hover:bg-white/5'
                )}
              >
                <span><span className="font-mono text-xs text-cyan-400 mr-3">0{i + 1}</span>{l.name}</span>
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </nav>
          <button
            onClick={() => { setOpen(false); onToggleMode(); }}
            className="mt-3 w-full px-4 py-3 rounded-xl text-sm font-bold bg-[#0D99FF]/10 text-[#6EC1FF] border border-[#0D99FF]/40 flex items-center justify-center gap-2"
          >
            <Frame className="w-4 h-4" />
            Open Design canvas
          </button>
          <button
            onClick={() => { setOpen(false); onOpenTerminal(); }}
            className="mt-2 w-full px-4 py-3 rounded-xl font-mono text-sm font-semibold bg-slate-900 text-emerald-300 border border-white/10"
          >
            $ open ~/resume — terminal
          </button>
        </div>
      )}
    </header>
  );
};
