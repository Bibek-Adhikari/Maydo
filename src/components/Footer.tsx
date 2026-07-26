import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { ArrowUp, Heart, Github, Linkedin, Mail, Youtube, Facebook, Instagram } from 'lucide-react';

interface FooterProps {
  theme: 'dark' | 'light' | 'cyber';
}

export const Footer: React.FC<FooterProps> = ({ theme }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`py-12 border-t ${
      theme === 'light'
        ? 'bg-slate-50 border-slate-200 text-slate-700'
        : 'bg-slate-950 border-slate-800 text-slate-400'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          {/* Left: Brand & Motto */}
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-lg font-bold text-white mb-1">
              <span className="p-1.5 rounded-lg bg-indigo-600 text-white text-xs">BA</span>
              <span className={theme === 'light' ? 'text-slate-900' : 'text-white'}>
                {PROFILE.name}
              </span>
            </div>
            <p className="text-xs font-mono text-cyan-400 italic">
              "{PROFILE.motto}"
            </p>
          </div>

          {/* Center: Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Bibek-Adhikari"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/50 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/bibek-adhikari-24149b2b3"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/50 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com/bibek.adhikari.9279807"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-600/50 transition-colors"
              title="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/crazy_bibek22"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-pink-500/50 transition-colors"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com/@web_crack"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-red-500/50 transition-colors"
              title="YouTube (@web_crack)"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Thanks & Scroll to top */}
          <div className="flex flex-col items-center md:items-end gap-2">
            <span className="text-xs font-semibold text-amber-400">
              ⭐ Thanks for visiting my portfolio! ⭐
            </span>
            <button
              onClick={scrollToTop}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-1.5 transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 text-center text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Bibek Adhikari. Built with React, TypeScript, Vite & TailwindCSS in Nepal 🇳🇵.</p>
        </div>

      </div>
    </footer>
  );
};
