import React, { useEffect, useMemo, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';
import {
  ArrowUpRight, Github, X, Check, Star, FolderGit2, Play, ExternalLink,
} from 'lucide-react';
import { Eyebrow, SectionHeader, cx, type Theme } from './ui';
import { PROJECT_METRICS, ROLE_PROJECTS, type HireRole } from './hireRole';
import { useDesign } from './designStore';

const FALLBACK_GRADIENTS = [
  'from-cyan-500/30 via-sky-500/10 to-violet-500/20',
  'from-emerald-500/25 via-teal-500/10 to-cyan-500/20',
  'from-violet-500/30 via-fuchsia-500/10 to-cyan-500/15',
  'from-amber-500/25 via-orange-500/10 to-rose-500/20',
  'from-sky-500/30 via-indigo-500/15 to-violet-500/20',
];

function ProjectImage({ p, i, eager }: { p: Project; i: number; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`w-full h-full bg-gradient-to-br ${FALLBACK_GRADIENTS[i % FALLBACK_GRADIENTS.length]} grid place-items-center`}>
        <span className="font-display font-bold text-4xl text-white/80">{p.title.charAt(0)}</span>
      </div>
    );
  }
  return (
    <img
      src={p.image}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
    />
  );
}

/** Click-to-load live embed — keeps initial page light, 1 click = real app. */
function TryLive({ url, title, light }: { url: string; title: string; light: boolean }) {
  const [loaded, setLoaded] = useState(false);
  if (!loaded) {
    return (
      <button
        onClick={() => setLoaded(true)}
        className={cx(
          'w-full rounded-xl border overflow-hidden group/try text-left transition-colors',
          light ? 'border-slate-200 hover:border-cyan-400' : 'border-white/10 hover:border-cyan-400/40 bg-black/40'
        )}
      >
        <span className="flex items-center gap-3 p-4">
          <span className="w-11 h-11 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white grid place-items-center shrink-0 group-hover/try:scale-105 transition-transform">
            <Play className="w-5 h-5 ml-0.5 fill-current" />
          </span>
          <span>
            <span className={cx('block text-[13.5px] font-bold', light ? 'text-slate-950' : 'text-white')}>
              Try {title} live — no signup
            </span>
            <span className={cx('block font-mono text-[11px] mt-0.5', light ? 'text-slate-500' : 'text-slate-500')}>
              loads the real app here · 1 click
            </span>
          </span>
        </span>
      </button>
    );
  }
  return (
    <div className={cx('rounded-xl border overflow-hidden', light ? 'border-slate-200' : 'border-white/10')}>
      <div className="relative aspect-[16/10] bg-slate-950">
        <iframe
          src={url}
          title={`${title} live app`}
          loading="lazy"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0 bg-white"
        />
      </div>
      <div className={cx('flex items-center justify-between px-3.5 py-2.5 text-[11.5px] font-mono', light ? 'bg-slate-50 text-slate-600' : 'bg-black/50 text-slate-400')}>
        <span className="truncate">{url.replace('https://', '')}</span>
        <a href={url} target="_blank" rel="noreferrer" className="font-bold text-cyan-500 hover:underline inline-flex items-center gap-1 shrink-0 ml-2">
          Open tab <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

export const Projects: React.FC<{ theme: Theme; hireRole: HireRole }> = ({ theme, hireRole }) => {
  const light = theme === 'light';
  const { doc } = useDesign();
  const [tab, setTab] = useState('All');
  const [selected, setSelected] = useState<Project | null>(null);

  // Reset embed when switching projects
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  const cats = useMemo(() => ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))], []);

  const list = useMemo(() => {
    let base = PROJECTS;
    const roleIds = ROLE_PROJECTS[hireRole];
    if (roleIds) base = base.filter((p) => roleIds.includes(p.id));
    if (tab !== 'All') base = base.filter((p) => p.category === tab);
    return base;
  }, [tab, hireRole]);

  return (
    <section className="py-16 sm:py-20" id="projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal">
          <SectionHeader
            theme={theme}
            eyebrow={<Eyebrow tone="emerald" theme={theme}>Work · try it live</Eyebrow>}
            title={doc.work.title}
            lede={doc.work.lede}
          />
        </div>

        <div className="reveal flex flex-wrap justify-center gap-1.5 mb-3 p-1 rounded-2xl border w-fit mx-auto"
          style={{ borderColor: light ? '#e2e8f0' : 'rgba(255,255,255,0.08)', background: light ? '#fff' : 'rgba(255,255,255,0.02)' }}>
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setTab(c)}
              aria-pressed={tab === c}
              className={cx(
                'px-3.5 py-2 rounded-xl text-[12.5px] font-bold transition-all',
                tab === c
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md'
                  : light ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <p className={cx('text-center font-mono text-[11.5px] mb-8', light ? 'text-slate-500' : 'text-slate-500')} aria-live="polite">
          {hireRole !== 'all' ? (
            <>filtered for <span className="font-bold text-cyan-500 capitalize">{hireRole}</span> · showing {list.length}</>
          ) : (
            <>showing {list.length} of {PROJECTS.length} · all live</>
          )}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {list.map((p, i) => (
            <article
              key={p.id}
              className={cx(
                'reveal group rounded-2xl border overflow-hidden flex flex-col card-lift',
                light
                  ? 'bg-white border-slate-200 hover:shadow-[0_24px_60px_-20px_rgba(15,23,42,0.3)] hover:border-slate-300'
                  : 'bg-white/[0.025] border-white/[0.08] hover:border-white/[0.18] hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]'
              )}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                <ProjectImage p={p} i={i} eager={i < 2} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className="px-2.5 py-1 rounded-full text-[10.5px] font-mono font-bold bg-black/60 backdrop-blur-md text-cyan-300 border border-white/15">
                    {p.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-emerald-400 text-emerald-950 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-900 animate-pulse" /> Live
                  </span>
                </div>
                {p.featured && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10.5px] font-bold bg-amber-400 text-amber-950 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" /> Top
                  </span>
                )}
                <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                  <button onClick={() => setSelected(p)}
                    className="flex-1 px-3 py-2 rounded-lg bg-white text-slate-950 text-[12px] font-bold hover:bg-cyan-200 transition-colors">
                    Try live ▶
                  </button>
                  {p.demoUrl && (
                    <a href={p.demoUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                      className="px-3 py-2 rounded-lg bg-black/60 backdrop-blur-md text-white text-[12px] font-bold border border-white/20 hover:bg-black/80 transition-colors">
                      Open ↗
                    </a>
                  )}
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className={cx('font-display font-bold text-[17px] leading-snug group-hover:text-cyan-400 transition-colors', light ? 'text-slate-950' : 'text-white')}>
                    {p.title}
                  </h3>
                  <span className={cx('font-display font-bold text-[15px] tabular-nums shrink-0', light ? 'text-slate-300' : 'text-slate-600')} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className={cx('mt-1 text-[13px] font-medium', light ? 'text-slate-600' : 'text-slate-300')}>{p.description}</p>
                <p className="mt-1.5 font-mono text-[11px] font-bold text-emerald-500">
                  {PROJECT_METRICS[p.id] || 'Live in production'}
                </p>
                <div className={cx('mt-4 pt-4 border-t flex items-center justify-between', light ? 'border-slate-100' : 'border-white/[0.07]')}>
                  <button onClick={() => setSelected(p)} className={cx('text-[12.5px] font-bold hover:underline underline-offset-4', light ? 'text-slate-700' : 'text-slate-300')}>
                    Try + details →
                  </button>
                  <div className="flex gap-1.5">
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noreferrer" aria-label={`${p.title} source code`}
                        className={cx('w-8 h-8 grid place-items-center rounded-lg border transition-colors', light ? 'border-slate-200 text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900' : 'border-white/10 text-slate-400 hover:text-white hover:border-white/25')}>
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {p.demoUrl && (
                      <a href={p.demoUrl} target="_blank" rel="noreferrer" aria-label={`${p.title} live site`}
                        className="w-8 h-8 grid place-items-center rounded-lg bg-cyan-500/15 border border-cyan-500/25 text-cyan-400 hover:bg-cyan-500 hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {list.length === 0 && (
          <div className={cx('rounded-2xl border p-10 text-center text-sm', light ? 'bg-white border-slate-200' : 'bg-white/[0.02] border-white/10')}>
            Nothing in this combo. <button className="font-bold text-cyan-500 hover:underline" onClick={() => setTab('All')}>Show all</button>
          </div>
        )}

        <div className="reveal mt-8 text-center">
          <a
            href="https://github.com/Bibek-Adhikari?tab=repositories"
            target="_blank" rel="noreferrer"
            className={cx('inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border transition-all',
              light ? 'bg-white border-slate-200 text-slate-900 hover:border-slate-400' : 'bg-white/[0.03] border-white/10 text-white hover:border-white/25')}
          >
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            All code on GitHub
          </a>
        </div>

        {/* Living case modal: problem (1 line) → try (real app) → code */}
        {selected && (
          <div
            className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog" aria-modal="true" aria-label={`${selected.title} live demo`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={cx('w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border shadow-2xl',
                light ? 'bg-white border-slate-200' : 'bg-[#0b1220] border-white/10')}
            >
              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-bold text-cyan-500">{selected.category} · ● Live</p>
                    <h3 className={cx('font-display font-bold text-2xl mt-1', light ? 'text-slate-950' : 'text-white')}>{selected.title}</h3>
                    <p className={cx('mt-1 text-[13.5px]', light ? 'text-slate-600' : 'text-slate-400')}>
                      <span className="font-bold">Problem:</span> {selected.description}
                    </p>
                    <p className="mt-1 font-mono text-[11.5px] font-bold text-emerald-500">
                      {PROJECT_METRICS[selected.id]}
                    </p>
                  </div>
                  <button onClick={() => setSelected(null)} aria-label="Close demo"
                    className="w-9 h-9 grid place-items-center rounded-full border shrink-0 border-white/15 bg-black/40 text-white hover:bg-black/80">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-5">
                  {selected.demoUrl ? (
                    <TryLive url={selected.demoUrl} title={selected.title} light={light} />
                  ) : (
                    <p className={cx('text-sm', light ? 'text-slate-600' : 'text-slate-400')}>Live link coming soon — code below.</p>
                  )}
                </div>

                <ul className="mt-5 space-y-1.5">
                  {selected.highlights.slice(0, 3).map((h) => (
                    <li key={h} className={cx('flex gap-2 text-[13px]', light ? 'text-slate-700' : 'text-slate-300')}>
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selected.tags.map((t) => (
                    <span key={t} className={cx('font-mono text-[11px] px-2.5 py-1 rounded-lg border', light ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-white/[0.04] border-white/10 text-slate-300')}>{t}</span>
                  ))}
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                  {selected.demoUrl && (
                    <a href={selected.demoUrl} target="_blank" rel="noreferrer"
                      className="flex-1 px-4 py-3 rounded-xl text-sm font-bold text-center text-[#06121f] accent-bg-grad hover:brightness-110">
                      Open full app ↗
                    </a>
                  )}
                  {selected.githubUrl && (
                    <a href={selected.githubUrl} target="_blank" rel="noreferrer"
                      className={cx('flex-1 px-4 py-3 rounded-xl text-sm font-bold text-center border flex items-center justify-center gap-2',
                        light ? 'border-slate-200 text-slate-900 hover:bg-slate-900 hover:text-white' : 'border-white/15 text-white hover:bg-white/10')}>
                      <Github className="w-4 h-4" /> Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
