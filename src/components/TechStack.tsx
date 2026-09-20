import React, { useEffect, useMemo, useState } from 'react';
import { TECH_SKILLS } from '../data/portfolioData';
import type { TechSkill } from '../types';
import { Search } from 'lucide-react';
import { Eyebrow, SectionHeader, cx, type Theme } from './ui';
import { ROLE_SKILLS, type HireRole } from './hireRole';
import { skillIcon } from './skillIcons';
import { useDesign } from './designStore';

// Custom groups — past-portfolio voice, not generic buckets.
const GROUPS: Array<{ id: string; title: string; hint: string; match: (s: TechSkill) => boolean }> = [
  { id: 'build', title: 'Build', hint: 'interfaces', match: (s) => s.category === 'Frontend' },
  { id: 'motion', title: 'Motion', hint: 'with purpose', match: (s) => s.category === 'Motion' || s.name === 'Three.js' },
  { id: 'data', title: 'Data', hint: 'behind it', match: (s) => s.category === 'Backend & DB' },
  { id: 'ship', title: 'Ship', hint: 'to the web', match: (s) => s.category === 'Deployment' || s.category === 'Tools' },
];

function SkillCard({ s, light }: { s: TechSkill; light: boolean }) {
  const Icon = skillIcon(s.icon);
  return (
    <article
      className={cx(
        'rounded-2xl border p-5 card-lift',
        light
          ? 'bg-white border-slate-200 hover:shadow-[0_16px_40px_-16px_rgba(15,23,42,0.25)] hover:border-slate-300'
          : 'bg-white/[0.025] border-white/[0.08] hover:border-white/[0.18]'
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className="w-10 h-10 rounded-xl grid place-items-center shrink-0 border"
          style={{ color: s.color, backgroundColor: `${s.color}14`, borderColor: `${s.color}30` }}
        >
          <Icon className="w-5 h-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className={cx('font-bold text-[15px] leading-tight truncate', light ? 'text-slate-950' : 'text-white')}>
            {s.name}
          </h3>
          <p className="font-mono text-[11px] text-slate-500">{s.category}</p>
        </div>
        <span className="font-display font-bold text-[15px] shrink-0" style={{ color: s.color }}>
          {s.level}
        </span>
      </div>

      <div className={cx('mt-3.5 h-1 rounded-full overflow-hidden', light ? 'bg-slate-100' : 'bg-white/[0.07]')}>
        <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${s.level}%`, backgroundColor: s.color }} />
      </div>

      <p className={cx('mt-3 text-[12.5px] leading-relaxed clamp-2', light ? 'text-slate-600' : 'text-slate-400')}>
        {s.description}
      </p>
      {s.proof && (
        <p className="mt-2 font-mono text-[11px] font-semibold text-emerald-500">↳ {s.proof}</p>
      )}
    </article>
  );
}

export const TechStack: React.FC<{ theme: Theme; hireRole: HireRole }> = ({ theme, hireRole }) => {
  const light = theme === 'light';
  const { doc } = useDesign();
  const [q, setQ] = useState('');

  useEffect(() => {
    setQ('');
  }, [hireRole]);

  const filtered = useMemo(() => {
    const roleNames = ROLE_SKILLS[hireRole];
    const needle = q.trim().toLowerCase();
    return TECH_SKILLS.filter((s) => {
      if (roleNames && !roleNames.includes(s.name)) return false;
      if (!needle) return true;
      return `${s.name} ${s.description}`.toLowerCase().includes(needle);
    });
  }, [q, hireRole]);

  return (
    <section className="py-16 sm:py-20" id="skills">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal">
          <SectionHeader
            theme={theme}
            eyebrow={<Eyebrow tone="cyan" theme={theme}>Skills · custom-built</Eyebrow>}
            title={doc.skills.title}
            lede={doc.skills.lede}
          />
        </div>

        <div className="reveal relative max-w-sm mb-8">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            type="search"
            placeholder="Filter skills — try GSAP…"
            aria-label="Filter skills"
            className={cx(
              'w-full pl-10 pr-4 py-2.5 text-[13px] rounded-xl border focus:outline-none focus:ring-2 focus:ring-cyan-500/60',
              light
                ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'
                : 'bg-white/[0.03] border-white/10 text-white placeholder:text-slate-500'
            )}
          />
        </div>

        {filtered.length === 0 ? (
          <div className={cx('rounded-2xl border p-12 text-center', light ? 'bg-white border-slate-200' : 'bg-white/[0.02] border-white/10')}>
            <p className={cx('font-semibold', light ? 'text-slate-800' : 'text-slate-300')}>No skills match “{q}”</p>
            <button onClick={() => setQ('')} className="mt-2 text-[13px] font-bold text-cyan-500 hover:underline">
              Clear search
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {GROUPS.map((g) => {
              const items = filtered.filter((s) => g.match(s));
              if (items.length === 0) return null;
              return (
                <div key={g.id}>
                  <div className="reveal flex items-baseline gap-2.5 mb-4">
                    <h3 className={cx('font-display font-bold text-xl', light ? 'text-slate-950' : 'text-white')}>
                      {g.title}
                    </h3>
                    <span className={cx('font-mono text-[11.5px]', light ? 'text-slate-400' : 'text-slate-500')}>
                      {g.hint} · {items.length}
                    </span>
                    <span className={cx('flex-1 h-px -translate-y-1', light ? 'bg-slate-200' : 'bg-white/10')} aria-hidden="true" />
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {items.map((s) => (
                      <div key={s.name} className="reveal">
                        <SkillCard s={s} light={light} />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <p className={cx('mt-8 font-mono text-[11.5px]', light ? 'text-slate-500' : 'text-slate-500')} aria-live="polite">
          {hireRole !== 'all' ? (
            <>for <span className="font-bold text-cyan-500 capitalize">{hireRole}</span> · {filtered.length} skills spotlighted</>
          ) : (
            <>{filtered.length} skills · each with shipping proof</>
          )}
        </p>
      </div>
    </section>
  );
};
