import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  ChevronDown,
} from 'lucide-react';
import { cx, type Theme } from './ui';
import { useDesign } from './designStore';

interface HeroProps {
  onOpenTerminal: () => void;
  theme: Theme;
}

const PORTRAIT = 'https://github.com/Bibek-Adhikari/Gsap-Web/blob/main/public/me.png?raw=true';
const PORTRAIT_FALLBACK = 'https://github.com/Bibek-Adhikari.png';

function useTypewriter(phrases: string[]) {
  const [text, setText] = useState('');
  const [idx, setIdx] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const full = phrases[idx % phrases.length];
    const speed = del ? 32 : 68;
    const t = setTimeout(() => {
      if (!del) {
        const next = full.slice(0, text.length + 1);
        setText(next);
        if (next.length === full.length) setTimeout(() => setDel(true), 1600);
      } else {
        const next = full.slice(0, text.length - 1);
        setText(next);
        if (next.length === 0) {
          setDel(false);
          setIdx((v) => (v + 1) % phrases.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, idx, phrases]);

  return text;
}

function Portrait({ light }: { light: boolean }) {
  const [src, setSrc] = useState(PORTRAIT);
  return (
    <div className="relative">
      <div
        className={cx(
          'relative rounded-2xl border p-3 pb-4 rotate-[1.5deg] hover:rotate-0 transition-transform duration-500 shadow-2xl',
          light ? 'bg-white border-slate-200' : 'bg-[#101828] border-white/10 shadow-black/60'
        )}
      >
        {/* tape corners */}
        <span className="absolute -top-2.5 left-8 w-16 h-6 rounded-sm bg-amber-200/70 -rotate-6 shadow-sm" aria-hidden="true" />
        <span className="absolute -top-2.5 right-8 w-16 h-6 rounded-sm bg-amber-200/70 rotate-3 shadow-sm" aria-hidden="true" />
        <img
          src={src}
          onError={() => {
            if (src !== PORTRAIT_FALLBACK) setSrc(PORTRAIT_FALLBACK);
          }}
          alt="Bibek Adhikari"
          className="rounded-xl w-full aspect-[4/5] object-cover object-top bg-slate-900"
          loading="eager"
        />
        <div className="flex items-center justify-between px-1 pt-3">
          <p className={cx('font-display font-bold text-[15px]', light ? 'text-slate-950' : 'text-white')}>
            Bibek<span className="text-cyan-500">.</span>
          </p>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-emerald-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> open to work
          </span>
        </div>
        <p className={cx('px-1 mt-0.5 font-mono text-[11px]', light ? 'text-slate-500' : 'text-slate-500')}>
          Kathmandu · “{PROFILE.motto}”
        </p>
      </div>

      <div className={cx('absolute -right-2 sm:-right-4 -bottom-4 px-3 py-2 rounded-xl border text-[11px] font-mono font-semibold shadow-xl -rotate-2', light ? 'bg-white border-slate-200 text-slate-800' : 'bg-[#0d1526] border-white/10 text-slate-200')}>
        6 apps live ↗
      </div>
    </div>
  );
}

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal, theme }) => {
  const light = theme === 'light';
  const typed = useTypewriter(PROFILE.typingPhrases);
  const { doc } = useDesign();

  return (
    <section className="relative pt-[108px] sm:pt-[132px] pb-10 sm:pb-14" id="hero">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
          {/* Copy — past-portfolio voice */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className={cx('font-mono text-[12.5px] font-semibold tracking-wide', light ? 'text-slate-500' : 'text-cyan-300/90')}>
              <span className={light ? 'text-slate-400' : 'text-slate-500'}>//</span> hello world
            </p>
            <h1
              className={cx(
                'font-display font-bold tracking-[-0.03em] leading-[1.02] text-[2.6rem] sm:text-6xl mt-2 text-balance',
                light ? 'text-slate-950' : 'text-white'
              )}
            >
              {doc.hero.name}
              <span className="block mt-2 accent-text-grad text-[1.65rem] sm:text-[2rem] leading-tight font-semibold">
                <span className="sr-only">Role: </span>
                {typed}
                <span className="type-caret" aria-hidden="true" />
              </span>
            </h1>

            <p className={cx('mt-5 text-[15px] sm:text-base leading-relaxed max-w-xl text-pretty', light ? 'text-slate-600' : 'text-slate-400')}>
              {doc.hero.sub}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-[#06121f] accent-bg-grad hover:brightness-110 hover:shadow-lg transition-all"
              >
                {doc.hero.ctaWork}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#contact"
                className={cx(
                  'inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border transition-all',
                  light
                    ? 'bg-white border-slate-200 text-slate-900 hover:border-slate-300 hover:shadow-md'
                    : 'bg-white/[0.04] border-white/10 text-white hover:border-white/25 hover:bg-white/[0.07]'
                )}
              >
                {doc.hero.ctaContact}
                <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              </a>
              <button
                onClick={onOpenTerminal}
                className={cx(
                  'inline-flex items-center gap-2 px-4 py-3 rounded-xl text-[13px] font-mono font-semibold border transition-all',
                  light
                    ? 'bg-slate-950 text-emerald-300 border-slate-950 hover:bg-slate-900'
                    : 'bg-black/40 text-emerald-300 border-white/10 hover:border-emerald-400/40'
                )}
              >
                <Terminal className="w-4 h-4" />
                $ resume --cli
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2">
                {[
                  { href: 'https://github.com/Bibek-Adhikari', label: 'GitHub', Icon: Github },
                  { href: 'https://linkedin.com/in/bibek-adhikari-24149b2b3', label: 'LinkedIn', Icon: Linkedin },
                  { href: 'mailto:bibekadhikari0763@gmail.com', label: 'Email', Icon: Mail },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    aria-label={label}
                    className={cx(
                      'w-9 h-9 grid place-items-center rounded-lg border transition-colors',
                      light
                        ? 'bg-white border-slate-200 text-slate-700 hover:text-slate-950 hover:border-slate-300'
                        : 'bg-white/[0.03] border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                    )}
                  >
                    <Icon className="w-[17px] h-[17px]" />
                  </a>
                ))}
              </div>
              <p className={cx('flex items-center gap-1.5 text-[12.5px] font-medium', light ? 'text-slate-500' : 'text-slate-500')}>
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                {doc.hero.location}
              </p>
            </div>

            {/* Proof stats */}
            <dl className={cx('mt-8 grid grid-cols-3 max-w-md divide-x rounded-2xl border overflow-hidden', light ? 'bg-white border-slate-200 divide-slate-200' : 'bg-white/[0.02] border-white/10 divide-white/10')}>
              {[
                ['6', 'live apps'],
                ['8', 'semesters of notes'],
                ['2', 'clients shipped'],
              ].map(([v, l]) => (
                <div key={l} className="px-4 py-3.5 text-center sm:text-left sm:px-5">
                  <dt className="sr-only">{l}</dt>
                  <dd className={cx('font-display font-bold text-lg leading-none', light ? 'text-slate-950' : 'text-white')}>{v}</dd>
                  <dd className={cx('mt-1 text-[11.5px] font-medium', light ? 'text-slate-500' : 'text-slate-500')}>{l}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Portrait — the human signal */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="max-w-[340px] w-full mx-auto lg:mx-0 lg:justify-self-end"
          >
            <Portrait light={light} />
          </motion.div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#projects"
            className={cx('inline-flex flex-col items-center gap-1 font-mono text-[11px] font-semibold tracking-widest uppercase', light ? 'text-slate-400 hover:text-slate-700' : 'text-slate-500 hover:text-slate-300')}
          >
            Scroll down
            <ChevronDown className="w-4 h-4 animate-bounce text-cyan-500" />
          </a>
        </div>
      </div>
    </section>
  );
};
