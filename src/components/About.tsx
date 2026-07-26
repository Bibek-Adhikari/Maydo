import React from 'react';
import { motion } from 'motion/react';
import { PROFILE, SEMESTER_JOURNEY } from '../data/portfolioData';
import { GraduationCap, HeartHandshake, Sparkles, Target, Compass, Zap, Globe, Mail, CheckCircle2, Clock } from 'lucide-react';

interface AboutProps {
  theme: 'dark' | 'light' | 'cyber';
}

export const About: React.FC<AboutProps> = ({ theme }) => {
  return (
    <section className="py-16 sm:py-24 relative" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>💫 About Me</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Building the Future with Code & Design
          </h2>
          <p className={`mt-3 text-base sm:text-lg ${
            theme === 'light' ? 'text-slate-600' : 'text-slate-400'
          }`}>
            A computer applications student dedicated to turning creative concepts into smooth, high-performing web & mobile experiences.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          
          {/* Card 1: Education */}
          <motion.div
            whileHover={{ y: -4 }}
            className={`p-6 rounded-2xl border transition-all ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                : theme === 'cyber'
                ? 'bg-slate-950/70 border-cyan-500/30 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className={`text-lg font-bold mb-2 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              🎓 BCA Student
            </h3>
            <p className={`text-sm leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
              Currently pursuing <strong>BCA (Bachelor of Computer Applications) - 2nd Semester</strong> in Nepal 🇳🇵, mastering programming principles, algorithms, and software design.
            </p>
          </motion.div>

          {/* Card 2: Tech Passion */}
          <motion.div
            whileHover={{ y: -4 }}
            className={`p-6 rounded-2xl border transition-all ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                : theme === 'cyber'
                ? 'bg-slate-950/70 border-cyan-500/30 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className={`text-lg font-bold mb-2 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              ⚛️ Frontend & React Mobile
            </h3>
            <p className={`text-sm leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
              Passionate about creating modern, responsive UI/UX using <strong>React, React Native, TypeScript, and TailwindCSS</strong> for cross-platform excellence.
            </p>
          </motion.div>

          {/* Card 3: Goals & Open Source */}
          <motion.div
            whileHover={{ y: -4 }}
            className={`p-6 rounded-2xl border transition-all ${
              theme === 'light'
                ? 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                : theme === 'cyber'
                ? 'bg-slate-950/70 border-cyan-500/30 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className={`text-lg font-bold mb-2 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              🎯 Full-Stack Vision
            </h3>
            <p className={`text-sm leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
              Exploring backend development, databases (PostgreSQL, Supabase, Firebase), APIs, and open-source projects to become a well-rounded software engineer.
            </p>
          </motion.div>

        </div>

        {/* Quick Bullet Points List from Profile */}
        <div className={`p-6 sm:p-8 rounded-2xl border mb-16 ${
          theme === 'light'
            ? 'bg-slate-50 border-slate-200'
            : 'bg-slate-900/60 border-slate-800'
        }`}>
          <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            <Zap className="w-5 h-5 text-amber-400" />
            <span>Key Details at a Glance</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <span className="text-xl">🔭</span>
              <div>
                <span className={`font-semibold ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
                  Current Focus:
                </span>{' '}
                <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-300'}>
                  Working on Personal & Open Source Web/Mobile Projects
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">🌐</span>
              <div>
                <span className={`font-semibold ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
                  Official Website:
                </span>{' '}
                <a
                  href="https://bibekadhikari.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline font-mono"
                >
                  https://bibekadhikari.tech
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">📫</span>
              <div>
                <span className={`font-semibold ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
                  Direct Email:
                </span>{' '}
                <a
                  href="mailto:bibekadhikari0763@gmail.com"
                  className="text-cyan-400 hover:underline font-mono"
                >
                  bibekadhikari0763@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">⚡</span>
              <div>
                <span className={`font-semibold ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>
                  Fun Fact:
                </span>{' '}
                <span className={theme === 'light' ? 'text-slate-600' : 'text-slate-300'}>
                  {PROFILE.funFact}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BCA Semester Learning Roadmap */}
        <div>
          <h3 className={`text-2xl font-bold mb-8 text-center ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            🎓 BCA Academic & Skill Journey
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEMESTER_JOURNEY.map((sem, idx) => (
              <div
                key={sem.period}
                className={`relative p-6 rounded-2xl border transition-all ${
                  sem.status === 'In Progress'
                    ? 'border-indigo-500/60 bg-gradient-to-b from-indigo-950/30 to-slate-900/80 shadow-lg shadow-indigo-500/10'
                    : theme === 'light'
                    ? 'bg-white border-slate-200'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full border ${
                    theme === 'light'
                      ? 'bg-slate-100 text-indigo-700 border-slate-200'
                      : 'bg-slate-800 text-cyan-300 border-slate-700'
                  }`}>
                    {sem.period}
                  </span>
                  
                  {sem.status === 'Completed' ? (
                    <span className="flex items-center gap-1 text-xs text-emerald-500 font-semibold">
                      <CheckCircle2 className="w-4 h-4" /> Completed
                    </span>
                  ) : sem.status === 'In Progress' ? (
                    <span className="flex items-center gap-1 text-xs text-amber-500 font-semibold animate-pulse">
                      <Clock className="w-4 h-4" /> Active Now
                    </span>
                  ) : (
                    <span className={`text-xs font-medium ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                      Upcoming
                    </span>
                  )}
                </div>

                <h4 className={`text-lg font-bold mb-2 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  {sem.title}
                </h4>

                <p className={`text-sm mb-4 leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                  {sem.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {sem.skillsLearned.map((skill) => (
                    <span
                      key={skill}
                      className={`text-xs font-mono px-2.5 py-1 rounded-md border ${
                        theme === 'light'
                          ? 'bg-slate-100 text-slate-800 border-slate-200 font-medium'
                          : 'bg-slate-800/80 text-slate-300 border-slate-700/60'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
