import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { Github, Activity, Trophy, Flame, BarChart2, RefreshCw, ExternalLink } from 'lucide-react';

interface GitHubStatsProps {
  theme: 'dark' | 'light' | 'cyber';
}

export const GitHubStats: React.FC<GitHubStatsProps> = ({ theme }) => {
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'graph' | 'trophies'>('overview');

  const username = PROFILE.githubUsername;

  const handleRefresh = () => {
    setReloadKey((prev) => prev + 1);
  };

  return (
    <section className="py-16 sm:py-24 relative" id="github-stats">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-purple-500/10 border border-purple-500/30 text-purple-400 mb-3">
            <Github className="w-3.5 h-3.5 text-purple-400" />
            <span>📊 GitHub Activity & Metrics</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Live Open Source Statistics
          </h2>
          <p className={`mt-3 text-base ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
            Real-time contribution graphs, commit streaks, top languages, and GitHub trophies for <strong className="text-purple-400">@{username}</strong>.
          </p>
        </div>

        {/* Dashboard Navigation & Refresh Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          
          {/* Subtabs */}
          <div className={`flex items-center gap-2 p-1 rounded-xl border ${
            theme === 'light' ? 'bg-slate-100 border-slate-200' : 'bg-slate-900/80 border-slate-800'
          }`}>
            <button
              onClick={() => setActiveSubTab('overview')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeSubTab === 'overview'
                  ? 'bg-purple-600 text-white shadow'
                  : theme === 'light'
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Overview Stats</span>
            </button>
            <button
              onClick={() => setActiveSubTab('graph')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeSubTab === 'graph'
                  ? 'bg-purple-600 text-white shadow'
                  : theme === 'light'
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Contribution Graph & Snake</span>
            </button>
            <button
              onClick={() => setActiveSubTab('trophies')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeSubTab === 'trophies'
                  ? 'bg-purple-600 text-white shadow'
                  : theme === 'light'
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>GitHub Trophies</span>
            </button>
          </div>

          {/* Refresh & Profile Link */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              className={`px-3 py-2 rounded-xl text-xs font-mono border flex items-center gap-1.5 transition-colors ${
                theme === 'light'
                  ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
              title="Refresh GitHub Widgets"
            >
              <RefreshCw className="w-3.5 h-3.5 text-cyan-500" />
              <span>Reload Widgets</span>
            </button>

            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 text-white flex items-center gap-1.5 shadow"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Profile</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

        </div>

        {/* Tab 1: Overview Stats */}
        {activeSubTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* GitHub Readme Stats */}
              <div className={`p-4 sm:p-6 rounded-2xl border shadow-xl flex flex-col items-center justify-center overflow-x-auto ${
                theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
              }`}>
                <h3 className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 self-start flex items-center gap-1.5 ${
                  theme === 'light' ? 'text-slate-700' : 'text-slate-400'
                }`}>
                  <BarChart2 className="w-4 h-4 text-cyan-500" />
                  <span>GitHub Profile Metrics</span>
                </h3>
                <img
                  key={`stats-${reloadKey}-${theme}`}
                  src={`https://github-readme-stats.shion.dev/api?username=${username}&theme=${theme === 'light' ? 'default' : 'github_dark'}&show_icons=true&hide_border=true&cache_bust=${reloadKey}`}
                  alt="Bibek Adhikari GitHub Stats"
                  className="max-w-full rounded-xl"
                  loading="lazy"
                />
              </div>

              {/* GitHub Streak Stats */}
              <div className={`p-4 sm:p-6 rounded-2xl border shadow-xl flex flex-col items-center justify-center overflow-x-auto ${
                theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
              }`}>
                <h3 className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 self-start flex items-center gap-1.5 ${
                  theme === 'light' ? 'text-slate-700' : 'text-slate-400'
                }`}>
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span>Contribution Streak</span>
                </h3>
                <img
                  key={`streak-${reloadKey}-${theme}`}
                  src={`https://streak-stats.demolab.com?user=${username}&theme=${theme === 'light' ? 'default' : 'github-dark'}&hide_border=true&cache_bust=${reloadKey}`}
                  alt="Bibek Adhikari GitHub Streak"
                  className="max-w-full rounded-xl"
                  loading="lazy"
                />
              </div>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Top Languages */}
              <div className={`p-4 sm:p-6 rounded-2xl border shadow-xl flex flex-col items-center justify-center overflow-x-auto ${
                theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
              }`}>
                <h3 className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 self-start ${
                  theme === 'light' ? 'text-slate-700' : 'text-slate-400'
                }`}>
                  Most Used Languages
                </h3>
                <img
                  key={`langs-${reloadKey}-${theme}`}
                  src={`https://github-readme-stats.shion.dev/api/top-langs/?username=${username}&layout=compact&theme=${theme === 'light' ? 'default' : 'github_dark'}&hide_border=true&cache_bust=${reloadKey}`}
                  alt="Bibek Adhikari Top Languages"
                  className="max-w-full rounded-xl"
                  loading="lazy"
                />
              </div>

              {/* Top Contributed Repositories */}
              <div className={`p-4 sm:p-6 rounded-2xl border shadow-xl flex flex-col items-center justify-center overflow-x-auto ${
                theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
              }`}>
                <h3 className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 self-start ${
                  theme === 'light' ? 'text-slate-700' : 'text-slate-400'
                }`}>
                  Top Contributed Repositories
                </h3>
                <img
                  key={`repos-${reloadKey}-${theme}`}
                  src={`https://github-contributor-stats.vercel.app/api?username=${username}&limit=5&theme=${theme === 'light' ? 'default' : 'github_dark'}&combine_all_yearly_contributions=true&cache_bust=${reloadKey}`}
                  alt="Top Contributed Repositories"
                  className="max-w-full rounded-xl"
                  loading="lazy"
                />
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: Graph & Snake */}
        {activeSubTab === 'graph' && (
          <div className="space-y-8">
            
            {/* Activity Graph */}
            <div className={`p-4 sm:p-6 rounded-2xl border shadow-xl overflow-x-auto text-center ${
              theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
            }`}>
              <h3 className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 text-left ${
                theme === 'light' ? 'text-slate-700' : 'text-slate-400'
              }`}>
                📈 GitHub Contribution Activity Graph
              </h3>
              <img
                key={`graph-${reloadKey}-${theme}`}
                src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=${theme === 'light' ? 'github-light' : 'github-dark'}&cache_bust=${reloadKey}`}
                alt="Bibek Adhikari GitHub Contribution Graph"
                className="w-full rounded-xl max-w-4xl mx-auto"
                loading="lazy"
              />
            </div>

            {/* Snake Animation */}
            <div className={`p-6 sm:p-8 rounded-2xl border shadow-xl text-center ${
              theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-950 border-slate-800'
            }`}>
              <h3 className="text-xs font-mono font-bold text-emerald-500 uppercase tracking-wider mb-4 flex items-center justify-center gap-2">
                <span>🐍 Contribution Snake</span>
              </h3>
              <p className={`text-xs mb-6 ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                An animated representation of GitHub commit activity feeding the contribution snake.
              </p>
              <div className={`flex justify-center p-6 rounded-xl border ${
                theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-900/80 border-slate-800'
              }`}>
                <img
                  src="https://profile-readme-generator.com/assets/snake.svg"
                  alt="GitHub Contribution Snake Animation"
                  className="max-w-full h-auto"
                />
              </div>
            </div>

          </div>
        )}

        {/* Tab 3: GitHub Trophies */}
        {activeSubTab === 'trophies' && (
          <div className={`p-6 sm:p-8 rounded-2xl border shadow-xl text-center overflow-x-auto ${
            theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900/90 border-slate-800'
          }`}>
            <h3 className="text-xs font-mono font-bold text-amber-500 uppercase tracking-wider mb-6 flex items-center justify-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>🏆 GitHub Profile Trophies</span>
            </h3>
            <div className="flex justify-center min-w-[320px]">
              <img
                key={`trophies-${reloadKey}-${theme}`}
                src={`https://github-profile-trophy.vercel.app/?username=${username}&theme=${theme === 'light' ? 'flat' : 'algolia'}&no-frame=true&margin-w=8&cache_bust=${reloadKey}`}
                alt="Bibek Adhikari GitHub Trophies"
                className="max-w-full rounded-xl"
                loading="lazy"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
