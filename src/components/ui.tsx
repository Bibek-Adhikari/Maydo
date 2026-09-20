import React from 'react';

export type Theme = 'dark' | 'light';

export const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(' ');

export function Eyebrow({
  icon,
  children,
  tone = 'cyan',
  theme = 'dark',
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  tone?: 'cyan' | 'emerald' | 'violet' | 'rose' | 'amber' | 'red';
  theme?: Theme;
}) {
  const tones: Record<string, string> = {
    cyan: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-400',
    emerald: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400',
    violet: 'bg-violet-500/10 border-violet-500/25 text-violet-300',
    rose: 'bg-rose-500/10 border-rose-500/25 text-rose-400',
    amber: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
    red: 'bg-red-500/10 border-red-500/25 text-red-400',
  };
  return (
    <span
      className={cx(
        'eyebrow border backdrop-blur-sm',
        tones[tone],
        theme === 'light' && 'bg-white shadow-sm'
      )}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = 'center',
  theme = 'dark',
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: 'center' | 'left';
  theme?: Theme;
}) {
  return (
    <div
      className={cx(
        'max-w-3xl mb-12 sm:mb-14',
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      )}
    >
      <div className="mb-4">{eyebrow}</div>
      <h2
        className={cx(
          'font-display text-[1.75rem] leading-[1.15] sm:text-4xl font-bold tracking-tight text-balance',
          theme === 'light' ? 'text-slate-900' : 'text-white'
        )}
      >
        {title}
      </h2>
      {lede ? (
        <p
          className={cx(
            'mt-4 text-[0.95rem] sm:text-base leading-relaxed text-pretty',
            theme === 'light' ? 'text-slate-600' : 'text-slate-400'
          )}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}

export type SiteMode = 'site' | 'figma';

export function useReveal(deps: React.DependencyList = []) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, deps);
}
