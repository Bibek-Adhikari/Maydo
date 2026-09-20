import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { Github, RefreshCw, ExternalLink, BarChart3, Activity } from 'lucide-react';
import { Eyebrow, SectionHeader, cx, type Theme } from './ui';

function Widget({
  title, src, alt, light, tall,
}: { title: string; src: string; alt: string; light: boolean; tall?: boolean }) {
  const [err, setErr] = useState(false);
  const [loaded, setLoaded] = useState(false);
  return (
    <figure className={cx('rounded-2xl border p-5 flex flex-col', light ? 'bg-white border-slate-200' : 'bg-white/[0.025] border-white/[0.08]')}>
      <figcaption className={cx('font-mono text-[11px] font-bold uppercase tracking-[0.12em] mb-4', light ? 'text-slate-500' : 'text-slate-500')}>
        {title}
      </figcaption>
      <div className={cx('flex-1 grid place-items-center min-h-[140px]', tall && 'min-h-[180px]')}>
        {!loaded && !err && <span className="font-mono text-xs text-slate-500 animate-pulse">loading stats…</span>}
        {err ? (
          <div className="text-center">
            <Github className="w-7 h-7 mx-auto text-slate-500 mb-2" />
            <p className={cx('text-[13px] font-semibold', light ? 'text-slate-700' : 'text-slate-300')}>Widget unavailable right now</p>
            <a href={`https://github.com/${PROFILE.githubUsername}`} target="_blank" rel="noreferrer"
              className="text-[12px] font-bold text-cyan-500 hover:underline">Open GitHub directly ↗</a>
          </div>
        ) : (
          <img
            src={src} alt={alt} loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setErr(true)}
            className={cx('max-w-full rounded-lg', !loaded && 'hidden')}
          />
        )}
      </div>
    </figure>
  );
}

export const GitHubStats: React.FC<{ theme: Theme }> = ({ theme }) => {
  const light = theme === 'light';
  const [tab, setTab] = useState<'overview' | 'activity'>('overview');
  const [bust, setBust] = useState(0);
  const u = PROFILE.githubUsername;
  const darkParam = light ? 'default' : 'github_dark';

  return (
    <section className="py-16 sm:py-20" id="github-stats">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal">
          <SectionHeader
            theme={theme}
            eyebrow={<Eyebrow tone="violet" theme={theme}>Open source</Eyebrow>}
            title="Activity, honestly shown"
            lede={<>Live widgets for <span className="font-mono font-bold text-violet-400">@{u}</span> — with graceful fallbacks when third-party stat services are down.</>}
          />
        </div>

        <div className="reveal flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className={cx('flex gap-1 p-1 rounded-2xl border', light ? 'bg-white border-slate-200' : 'bg-white/[0.02] border-white/10')}>
            {([
              ['overview', 'Overview', BarChart3],
              ['activity', 'Activity', Activity],
            ] as const).map(([k, label, Icon]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                aria-pressed={tab === k}
                className={cx('px-4 py-2 rounded-xl text-[12.5px] font-bold inline-flex items-center gap-1.5 transition-all',
                  tab === k
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow'
                    : light ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-400 hover:bg-white/[0.06] hover:text-white')}
              >
                <Icon className="w-3.5 h-3.5" /> {label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => setBust((v) => v + 1)}
              className={cx('px-3.5 py-2.5 rounded-xl text-[12px] font-mono font-semibold border inline-flex items-center gap-1.5',
                light ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100' : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.06]')}>
              <RefreshCw className="w-3.5 h-3.5 text-cyan-500" /> Reload
            </button>
            <a href={`https://github.com/${u}`} target="_blank" rel="noreferrer"
              className="px-4 py-2.5 rounded-xl text-[12.5px] font-bold bg-gradient-to-r from-violet-600 to-indigo-600 text-white inline-flex items-center gap-1.5">
              <Github className="w-4 h-4" /> Profile <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {tab === 'overview' ? (
          <div className="grid md:grid-cols-2 gap-4">
            <div className="reveal">
              <Widget light={light} title="Profile metrics" alt="GitHub stats"
                src={`https://github-readme-stats.shion.dev/api?username=${u}&theme=${darkParam}&show_icons=true&hide_border=true&cb=${bust}`} />
            </div>
            <div className="reveal">
              <Widget light={light} title="Top languages" alt="Top languages"
                src={`https://github-readme-stats.shion.dev/api/top-langs/?username=${u}&layout=compact&theme=${darkParam}&hide_border=true&cb=${bust}`} />
            </div>
          </div>
        ) : (
          <div className="reveal">
            <Widget light={light} tall title="Contribution graph — last 12 months" alt="Contribution graph"
              src={`https://github-readme-activity-graph.vercel.app/graph?username=${u}&theme=${light ? 'github-light' : 'github-dark'}&hide_border=true&cb=${bust}`} />
            <p className={cx('mt-3 font-mono text-[11.5px] text-center', light ? 'text-slate-500' : 'text-slate-500')}>
              Tip: streak + trophy widgets were removed — they fail most often and add no signal. Graph + languages tell the real story.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
