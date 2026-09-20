import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin, Youtube, Instagram, Facebook } from 'lucide-react';
import { cx, type Theme } from './ui';

const LINKS = [
  { name: 'Work', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Channel', href: '#youtube' },
  { name: 'Contact', href: '#contact' },
];

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Bibek-Adhikari', Icon: Github },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/bibek-adhikari-24149b2b3', Icon: Linkedin },
  { label: 'YouTube', href: 'https://youtube.com/@web_crack', Icon: Youtube },
  { label: 'Instagram', href: 'https://instagram.com/crazy_bibek22', Icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com/bibek.adhikari.9279807', Icon: Facebook },
];

export const Footer: React.FC<{ theme: Theme }> = ({ theme }) => {
  const light = theme === 'light';
  return (
    <footer className={cx('border-t', light ? 'bg-white border-slate-200' : 'bg-black/30 border-white/[0.07]')}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-[1.2fr_1fr_1fr] gap-8">
          <div>
            <p className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl grid place-items-center font-display font-bold text-[13px] text-white bg-gradient-to-br from-cyan-500 via-sky-600 to-violet-600">B.</span>
              <span className={cx('font-display font-bold text-[17px]', light ? 'text-slate-950' : 'text-white')}>Bibek<span className="text-cyan-400">.</span></span>
            </p>
            <p className="mt-3 font-mono text-[12px] text-cyan-500">“{PROFILE.motto}”</p>
            <p className={cx('mt-2 text-[13px] leading-relaxed max-w-xs', light ? 'text-slate-600' : 'text-slate-400')}>
              Frontend & React Native developer from Nepal — React, TypeScript, and study projects turned into shipped apps.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className={cx('font-mono text-[11px] font-bold uppercase tracking-[0.14em] mb-3', light ? 'text-slate-500' : 'text-slate-500')}>Explore</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={cx('text-[13.5px] font-semibold hover:text-cyan-400 transition-colors', light ? 'text-slate-700' : 'text-slate-400')}>{l.name}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className={cx('font-mono text-[11px] font-bold uppercase tracking-[0.14em] mb-3', light ? 'text-slate-500' : 'text-slate-500')}>Connect</p>
            <div className="flex flex-wrap gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className={cx('w-9 h-9 grid place-items-center rounded-lg border transition-colors',
                    light ? 'border-slate-200 text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900' : 'border-white/10 text-slate-400 hover:text-white hover:border-white/25 hover:bg-white/[0.06]')}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={cx('mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-mono font-semibold border transition-colors',
                light ? 'border-slate-200 text-slate-700 hover:bg-slate-100' : 'border-white/10 text-slate-300 hover:bg-white/[0.06]')}
            >
              Back to top <ArrowUp className="w-3.5 h-3.5 text-cyan-500" />
            </button>
          </div>
        </div>
        <div className={cx('mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px]',
          light ? 'border-slate-200 text-slate-500' : 'border-white/[0.07] text-slate-500')}>
          <p>© {new Date().getFullYear()} {PROFILE.name} · Built with React, Vite & Tailwind in Nepal</p>
          <p className="font-mono">v2.0 “clarity” redesign · <span className="text-emerald-500">●</span> all systems normal</p>
        </div>
      </div>
    </footer>
  );
};
