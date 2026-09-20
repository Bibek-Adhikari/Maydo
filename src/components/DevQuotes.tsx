import React, { useCallback, useEffect, useState } from 'react';
import { DEV_QUOTES } from '../data/portfolioData';
import { Quote, ArrowRight, ArrowLeft } from 'lucide-react';
import { cx, type Theme } from './ui';

export const DevQuotes: React.FC<{ theme: Theme }> = ({ theme }) => {
  const light = theme === 'light';
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const q = DEV_QUOTES[i % DEV_QUOTES.length];

  const next = useCallback(() => setI((v) => (v + 1) % DEV_QUOTES.length), []);
  const prev = useCallback(() => setI((v) => (v - 1 + DEV_QUOTES.length) % DEV_QUOTES.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next, paused]);

  return (
    <section className="py-8" id="dev-quotes" aria-label="Developer quotes">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div
          className={cx('reveal rounded-2xl border p-6 sm:p-8 text-center relative overflow-hidden',
            light ? 'bg-white border-slate-200' : 'bg-white/[0.025] border-white/[0.08]')}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <span className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
          <Quote className="w-6 h-6 mx-auto text-cyan-500 mb-4" aria-hidden="true" />
          <blockquote key={i}>
            <p className={cx('font-display text-lg sm:text-xl leading-relaxed text-balance', light ? 'text-slate-900' : 'text-white')}>
              “{q.quote}”
            </p>
            <footer className="mt-3 font-mono text-[12px] text-slate-500">— {q.author}</footer>
          </blockquote>
          <div className="mt-5 flex items-center justify-center gap-2">
            <button onClick={prev} aria-label="Previous quote"
              className={cx('w-8 h-8 grid place-items-center rounded-lg border', light ? 'border-slate-200 text-slate-600 hover:bg-slate-100' : 'border-white/10 text-slate-400 hover:bg-white/[0.06]')}>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5" role="tablist" aria-label="Choose quote">
              {DEV_QUOTES.map((_, d) => (
                <button
                  key={d} role="tab" aria-selected={d === i % DEV_QUOTES.length} aria-label={`Quote ${d + 1}`}
                  onClick={() => setI(d)}
                  className={cx('h-1.5 rounded-full transition-all', d === i % DEV_QUOTES.length ? 'w-6 bg-cyan-400' : 'w-1.5 bg-slate-500/50 hover:bg-slate-400')}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Next quote"
              className={cx('w-8 h-8 grid place-items-center rounded-lg border', light ? 'border-slate-200 text-slate-600 hover:bg-slate-100' : 'border-white/10 text-slate-400 hover:bg-white/[0.06]')}>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
