import React, { useState } from 'react';
import { DEV_QUOTES } from '../data/portfolioData';
import { Quote, RefreshCw, Sparkles } from 'lucide-react';

interface DevQuotesProps {
  theme: 'dark' | 'light' | 'cyber';
}

export const DevQuotes: React.FC<DevQuotesProps> = ({ theme }) => {
  const [quoteIndex, setQuoteIndex] = useState<number>(0);
  const [reloadKey, setReloadKey] = useState<number>(0);

  const currentQuote = DEV_QUOTES[quoteIndex];

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % DEV_QUOTES.length);
    setReloadKey((prev) => prev + 1);
  };

  return (
    <section className="py-12 relative" id="dev-quotes">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className={`p-6 sm:p-8 rounded-2xl border backdrop-blur-xl transition-all shadow-xl ${
          theme === 'cyber'
            ? 'bg-slate-950/90 border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)]'
            : 'bg-slate-900/90 border-slate-800'
        }`}>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                <Quote className="w-4 h-4" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
                ✍ Random Developer Quote
              </span>
            </div>

            <button
              onClick={handleNextQuote}
              className="px-3 py-1.5 rounded-xl text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/80 flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
              <span>Next Quote</span>
            </button>
          </div>

          {/* Display TokyoNight Readme Quote Widget */}
          <div className="flex justify-center mb-6 overflow-x-auto">
            <img
              key={`tokyonight-quote-${reloadKey}`}
              src={`https://quotes-github-readme.vercel.app/api?type=horizontal&theme=tokyonight&cache_bust=${reloadKey}`}
              alt="Random Developer Quote TokyoNight"
              className="max-w-full rounded-xl shadow-md"
              loading="lazy"
            />
          </div>

          {/* Interactive Quote Card */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 text-center">
            <p className="text-base sm:text-lg font-serif italic text-cyan-200 mb-2">
              "{currentQuote.quote}"
            </p>
            <p className="text-xs font-mono text-slate-400">
              — {currentQuote.author}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
