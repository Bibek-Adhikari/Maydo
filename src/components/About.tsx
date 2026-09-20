import React from 'react';
import { PROFILE, SEMESTER_JOURNEY } from '../data/portfolioData';
import {
  GraduationCap, Smartphone, Layers, ArrowUpRight,
  CheckCircle2, CircleDashed, Loader2,
} from 'lucide-react';
import { Eyebrow, SectionHeader, cx, type Theme } from './ui';
import { useDesign } from './designStore';

export const About: React.FC<{ theme: Theme }> = ({ theme }) => {
  const light = theme === 'light';
  const { doc } = useDesign();
  const card = cx(
    'rounded-2xl border p-6 sm:p-7 card-lift',
    light
      ? 'bg-white border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.06)] hover:shadow-lg'
      : 'bg-white/[0.025] border-white/[0.08] hover:border-white/[0.16] hover:bg-white/[0.04]'
  );

  return (
    <section className="py-16 sm:py-20" id="about">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal">
          <SectionHeader
            theme={theme}
            align="center"
            eyebrow={<Eyebrow tone="violet" theme={theme}>About</Eyebrow>}
            title={doc.about.title}
            lede={doc.about.lede}
          />
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          <div className={`${card} reveal md:col-span-1`}>
            <div className="w-11 h-11 rounded-xl grid place-items-center bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className={`font-display font-bold text-[17px] ${light ? 'text-slate-950' : 'text-white'}`}>BCA · 2nd Semester</h3>
            <p className={`mt-2 text-[13.5px] leading-relaxed ${light ? 'text-slate-600' : 'text-slate-400'}`}>
              {PROFILE.education}. Grounded in C, OOP and data structures — applied daily in React projects.
            </p>
            <a href="https://bibekadhikari.tech" target="_blank" rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-cyan-500 hover:gap-2 transition-all">
              bibekadhikari.tech <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className={`${card} reveal md:col-span-1`}>
            <div className="w-11 h-11 rounded-xl grid place-items-center bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className={`font-display font-bold text-[17px] ${light ? 'text-slate-950' : 'text-white'}`}>Interfaces in motion</h3>
            <p className={`mt-2 text-[13.5px] leading-relaxed ${light ? 'text-slate-600' : 'text-slate-400'}`}>
              React, React Native and GSAP for clean, modern UI with subtle animation. Responsive on every device.
            </p>
            <p className={`mt-4 font-mono text-[11.5px] ${light ? 'text-slate-500' : 'text-slate-500'}`}>
              design → code → ship → iterate
            </p>
          </div>

          <div className={`${card} reveal md:col-span-1`}>
            <div className="w-11 h-11 rounded-xl grid place-items-center bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className={`font-display font-bold text-[17px] ${light ? 'text-slate-950' : 'text-white'}`}>Full-stack direction</h3>
            <p className={`mt-2 text-[13.5px] leading-relaxed ${light ? 'text-slate-600' : 'text-slate-400'}`}>
              Firebase, Supabase and PostgreSQL for auth and data. Next: Node APIs and open source.
            </p>
            <p className="mt-4 font-mono text-[11.5px] text-emerald-500">● {PROFILE.funFact}</p>
          </div>
        </div>

        {/* Journey — single timeline */}
        <div className={cx('reveal mt-5 rounded-2xl border p-6 sm:p-8', light ? 'bg-white border-slate-200' : 'bg-white/[0.02] border-white/[0.08]')}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h3 className={`font-display font-bold text-lg ${light ? 'text-slate-950' : 'text-white'}`}>BCA journey</h3>
            <p className={`font-mono text-[11.5px] ${light ? 'text-slate-500' : 'text-slate-500'}`}>semester 01 → 04</p>
          </div>
          <ol className="relative ml-1.5 border-l-2 border-dashed space-y-7 pl-6 sm:pl-8" style={{ borderColor: light ? '#e2e8f0' : 'rgba(255,255,255,0.12)' }}>
            {SEMESTER_JOURNEY.map((s) => (
              <li key={s.period} className="relative">
                <span className={cx(
                  'absolute -left-[33px] sm:-left-[41px] top-0 w-5 h-5 rounded-full grid place-items-center border-2',
                  light ? 'bg-white border-slate-200' : 'bg-[#0b1220] border-white/15'
                )}>
                  {s.status === 'Completed'
                    ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    : s.status === 'In Progress'
                      ? <Loader2 className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                      : <CircleDashed className="w-3.5 h-3.5 text-slate-500" />}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cx('font-mono text-[11px] font-bold px-2.5 py-1 rounded-full border',
                    s.status === 'In Progress'
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                      : light ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-white/5 border-white/10 text-slate-400')}>
                    {s.period}
                  </span>
                  <span className={cx('text-[11px] font-bold uppercase tracking-wider',
                    s.status === 'Completed' ? 'text-emerald-500' : s.status === 'In Progress' ? 'text-cyan-400' : light ? 'text-slate-400' : 'text-slate-500')}>
                    {s.status === 'In Progress' ? '● Active now' : s.status}
                  </span>
                </div>
                <h4 className={`mt-1.5 font-display font-bold text-[15px] ${light ? 'text-slate-900' : 'text-white'}`}>{s.title}</h4>
                <p className={`mt-1 text-[13px] leading-relaxed max-w-3xl ${light ? 'text-slate-600' : 'text-slate-400'}`}>{s.description}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {s.skillsLearned.map((k) => (
                    <span key={k} className={cx('font-mono text-[11px] px-2 py-1 rounded-md border', light ? 'bg-slate-50 border-slate-200 text-slate-600' : 'bg-white/[0.03] border-white/10 text-slate-400')}>{k}</span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
