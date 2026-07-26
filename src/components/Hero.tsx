import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { Code2, Sparkles, Terminal, ArrowRight, ExternalLink, Mail, Github, Linkedin, Eye } from 'lucide-react';

interface HeroProps {
  onOpenTerminal: () => void;
  theme: 'dark' | 'light' | 'cyber';
}

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal, theme }) => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const fullText = PROFILE.typingPhrases[currentPhraseIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText.length === fullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % PROFILE.typingPhrases.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhraseIndex]);

  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden" id="hero">
      
      {/* Background Waving Gradient Art Simulation */}
      <div className="absolute top-0 left-0 right-0 h-64 sm:h-80 pointer-events-none opacity-90 overflow-hidden z-0">
        <svg
          viewBox="0 0 1200 220"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6C63FF" />
              <stop offset="50%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#7928CA" />
            </linearGradient>
            <linearGradient id="waveGradient2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(108, 99, 255, 0.3)" />
              <stop offset="100%" stopColor="rgba(0, 212, 255, 0.1)" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1200,0 L1200,140 Q900,200 600,150 Q300,100 0,160 Z"
            fill="url(#waveGradient)"
            className="opacity-80"
          />
          <path
            d="M0,0 L1200,0 L1200,160 Q800,90 400,180 Q100,120 0,190 Z"
            fill="url(#waveGradient2)"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
          
          {/* Main Hero Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill Badge */}
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border backdrop-blur-md shadow-sm ${
              theme === 'light'
                ? 'bg-indigo-50 border-indigo-200 text-indigo-900'
                : 'bg-white/10 border-white/20 text-white'
            }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Available for Freelance & Collaborative Projects</span>
            </div>

            {/* Greeting Title */}
            <div>
              <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight ${
                theme === 'light' ? 'text-slate-900' : 'text-white drop-shadow-md'
              }`}>
                Hi 👋, I'm <span className={
                  theme === 'light'
                    ? 'bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 font-black'
                    : 'bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-200'
                }>{PROFILE.name}</span>
              </h1>
              
              {/* Animated Typewriter Title */}
              <div className="mt-4 h-12 flex items-center">
                <span className={`text-xl sm:text-2xl font-mono font-semibold tracking-wide ${
                  theme === 'light'
                    ? 'text-indigo-600'
                    : theme === 'cyber'
                    ? 'text-cyan-400'
                    : 'text-indigo-300'
                }`}>
                  {displayText}
                  <span className="animate-pulse border-r-2 border-cyan-400 ml-1">&nbsp;</span>
                </span>
              </div>
            </div>

            {/* Subtitle / Bio summary */}
            <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${
              theme === 'light' ? 'text-slate-700' : 'text-slate-300'
            }`}>
              🎓 <strong className={theme === 'light' ? 'text-slate-900 font-bold' : 'text-white font-semibold'}>BCA 2nd Semester Student</strong> from Nepal 🇳🇵 passionate about building modern, responsive web applications with <span className={theme === 'light' ? 'text-cyan-700 font-bold' : 'text-cyan-400 font-medium'}>React</span>, <span className={theme === 'light' ? 'text-cyan-700 font-bold' : 'text-cyan-400 font-medium'}>React Native</span>, and full-stack cloud tooling.
            </p>

            {/* Profile Visitor Badge & Quick Socials */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://komarev.com/ghpvc/?username=Bibek-Adhikari"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:scale-105 transition-transform"
                title="Profile Visitor Counter"
              >
                <img
                  src="https://komarev.com/ghpvc/?username=Bibek-Adhikari&style=for-the-badge&color=blueviolet"
                  alt="Profile Views Counter"
                  className="h-7 sm:h-8 rounded shadow-sm"
                />
              </a>

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/Bibek-Adhikari"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg border transition-colors ${
                    theme === 'light'
                      ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-white border-slate-700'
                  }`}
                  title="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com/in/bibek-adhikari-24149b2b3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-blue-600/80 hover:bg-blue-600 text-white transition-colors"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:bibekadhikari0763@gmail.com"
                  className="p-2 rounded-lg bg-red-600/80 hover:bg-red-600 text-white transition-colors"
                  title="Email Me"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                id="hero-view-projects-btn"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenTerminal}
                className="px-5 py-3 rounded-xl text-sm font-mono font-medium text-emerald-400 bg-slate-900 border border-slate-700/80 hover:border-emerald-500/50 hover:bg-slate-800 transition-all flex items-center gap-2 shadow-md"
                id="hero-cli-resume-btn"
              >
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>$ resume --cli</span>
              </button>

              <a
                href="https://bibekadhikari.tech"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 border ${
                  theme === 'light'
                    ? 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                    : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span>bibekadhikari.tech</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </motion.div>

          {/* Right Side Visual Giphy / Animated Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className={`relative p-3 rounded-2xl border backdrop-blur-xl transition-all ${
              theme === 'cyber'
                ? 'bg-slate-950/80 border-cyan-500/30 shadow-[0_0_25px_rgba(6,182,212,0.2)]'
                : 'bg-slate-900/80 border-slate-800 shadow-2xl'
            }`}>
              
              {/* Window Header Dots */}
              <div className="flex items-center justify-between pb-3 px-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                </div>
                <div className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Bibek-Adhikari.tsx</span>
                </div>
              </div>

              {/* Animated GIF / Avatar Frame */}
              <div className="p-3">
                <img
                  src="https://media.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif"
                  alt="Bibek Adhikari Developer Animation"
                  className="rounded-xl w-full max-w-[340px] sm:max-w-[380px] object-cover border border-slate-800 shadow-inner"
                />
              </div>

              {/* Motto Banner */}
              <div className="p-3 bg-slate-950/90 rounded-xl border border-slate-800/80 mt-1 text-center">
                <p className="text-xs font-mono text-cyan-300 tracking-wider">
                  "{PROFILE.motto}"
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
