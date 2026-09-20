import React from 'react';
import {
  MonitorSmartphone, PenTool, Waves, Gauge, LayoutTemplate, Sparkles, ArrowUpRight,
} from 'lucide-react';
import { Eyebrow, SectionHeader, cx, type Theme } from './ui';
import { useDesign } from './designStore';

const SERVICES = [
  {
    n: '01',
    title: 'Frontend Development',
    desc: 'Fast, responsive interfaces in React with clean UI practices.',
    Icon: MonitorSmartphone,
  },
  {
    n: '02',
    title: 'UI / UX Design',
    desc: 'Minimal, user-focused layouts — spacing and usability first.',
    Icon: PenTool,
  },
  {
    n: '03',
    title: 'Web Animations',
    desc: 'Smooth, meaningful motion with GSAP that guides, not distracts.',
    Icon: Waves,
  },
  {
    n: '04',
    title: 'Responsive Design',
    desc: 'Perfect on every device, from budget phones to desktops.',
    Icon: LayoutTemplate,
  },
  {
    n: '05',
    title: 'Performance',
    desc: 'Optimized loads, assets and animation budgets.',
    Icon: Gauge,
  },
  {
    n: '06',
    title: 'Portfolios & Landing Pages',
    desc: 'Pages that make a strong first impression — like this one.',
    Icon: Sparkles,
  },
];

export const Services: React.FC<{ theme: Theme }> = ({ theme }) => {
  const light = theme === 'light';
  const { doc } = useDesign();
  return (
    <section className="py-16 sm:py-20" id="services">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal">
          <SectionHeader
            theme={theme}
            eyebrow={<Eyebrow tone="amber" theme={theme}>Services</Eyebrow>}
            title={doc.services.title}
            lede={doc.services.lede}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map(({ n, title, desc, Icon }) => (
            <div
              key={n}
              className={cx(
                'reveal group rounded-2xl border p-6 card-lift',
                light
                  ? 'bg-white border-slate-200 hover:shadow-lg hover:border-slate-300'
                  : 'bg-white/[0.025] border-white/[0.08] hover:border-white/[0.18]'
              )}
            >
              <div className="flex items-start justify-between">
                <span
                  className={cx(
                    'w-11 h-11 rounded-xl grid place-items-center border',
                    light
                      ? 'bg-slate-950 text-cyan-300 border-slate-950'
                      : 'bg-white/[0.04] text-cyan-300 border-white/10 group-hover:border-cyan-400/30'
                  )}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span className={cx('font-display font-bold text-[13px] tabular-nums', light ? 'text-slate-300' : 'text-slate-600')}>
                  {n}
                </span>
              </div>
              <h3 className={cx('mt-4 font-display font-bold text-[16px]', light ? 'text-slate-950' : 'text-white')}>
                {title}
              </h3>
              <p className={cx('mt-1.5 text-[13px] leading-relaxed', light ? 'text-slate-600' : 'text-slate-400')}>
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="reveal mt-8 text-center">
          <p className={cx('text-[14px] font-medium', light ? 'text-slate-600' : 'text-slate-400')}>
            Ready to collaborate on a smooth, modern project?
          </p>
          <a
            href="#contact"
            className="mt-3 inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-sm font-bold text-[#06121f] accent-bg-grad hover:brightness-110 transition-all"
          >
            Get in touch <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export const Philosophy: React.FC<{ theme: Theme }> = ({ theme }) => {
  const light = theme === 'light';
  return (
    <section className="py-6" aria-label="Design philosophy">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div
          className={cx(
            'reveal rounded-2xl border p-8 sm:p-10 text-center relative overflow-hidden',
            light ? 'bg-white border-slate-200' : 'bg-white/[0.025] border-white/[0.08]'
          )}
        >
          <span className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" aria-hidden="true" />
          <p className={cx('font-mono text-[11px] font-bold uppercase tracking-[0.16em]', light ? 'text-slate-400' : 'text-slate-500')}>
            Design philosophy
          </p>
          <blockquote className={cx('mt-4 font-display text-xl sm:text-2xl leading-snug text-balance', light ? 'text-slate-950' : 'text-white')}>
            “Minimalism, clarity, and motion with purpose. Animations guide users — never distract them.”
          </blockquote>
          <p className="mt-4 font-mono text-[12px] text-slate-500">— how every project above was built</p>
        </div>
      </div>
    </section>
  );
};
