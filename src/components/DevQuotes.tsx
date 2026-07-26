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
            : theme === 'light'
            ? 'bg-white border-slate-200'
            : 'bg-slate-900/90 border-slate-800'
        }`}>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                <Quote className="w-4 h-4" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-500">
                ✍ Random Developer Quote
              </span>
            </div>

            <button
              onClick={handleNextQuote}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono border flex items-center gap-1.5 transition-colors ${
                theme === 'light'
                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700/80'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5 text-cyan-500" />
              <span>Next Quote</span>
            </button>
          </div>

          {/* Display TokyoNight Readme Quote Widget */}
          <div className="flex justify-center mb-6 overflow-x-auto">
            <img
              key={`tokyonight-quote-${reloadKey}-${theme}`}
              src={`https://quotes-github-readme.vercel.app/api?type=horizontal&theme=${theme === 'light' ? 'default' : 'tokyonight'}&cache_bust=${reloadKey}`}
              alt="Random Developer Quote"
              className="max-w-full rounded-xl shadow-md"
              loading="lazy"
            />
          </div>

          {/* Interactive Quote Card */}
          <div className={`p-4 rounded-xl border text-center ${
            theme === 'light' ? 'bg-indigo-50/60 border-indigo-200' : 'bg-slate-950/80 border-slate-800/80'
          }`}>
            <p className={`text-base sm:text-lg font-serif italic mb-2 ${
              theme === 'light' ? 'text-indigo-950 font-medium' : 'text-cyan-200'
            }`}>
              "{currentQuote.quote}"
            </p>
            <p className={`text-xs font-mono ${
              theme === 'light' ? 'text-slate-600 font-semibold' : 'text-slate-400'
            }`}>
              — {currentQuote.author}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
