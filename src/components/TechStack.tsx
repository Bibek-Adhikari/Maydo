import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TECH_SKILLS } from '../data/portfolioData';
import { Code2, Search, Sparkles, Copy, Check, Filter } from 'lucide-react';

interface TechStackProps {
  theme: 'dark' | 'light' | 'cyber';
}

export const TechStack: React.FC<TechStackProps> = ({ theme }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedBadge, setCopiedBadge] = useState<string | null>(null);

  const categories = ['All', 'Frontend', 'Backend & DB', 'Deployment', 'Tools'];

  const filteredSkills = TECH_SKILLS.filter((skill) => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyBadge = (badgeUrl: string, skillName: string) => {
    navigator.clipboard.writeText(badgeUrl);
    setCopiedBadge(skillName);
    setTimeout(() => setCopiedBadge(null), 2000);
  };

  return (
    <section className="py-16 sm:py-24 relative" id="skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-3">
            <Code2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>💻 Tech Stack</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Technologies & Tools I Work With
          </h2>
          <p className={`mt-3 text-base ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
            Explore the frameworks, libraries, cloud databases, and development tooling in my stack.
          </p>
        </div>

        {/* Controls: Category Tabs & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20'
                    : theme === 'light'
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search skills (e.g. React, Firebase)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors ${
                theme === 'light'
                  ? 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                  : 'bg-slate-900 border-slate-800 text-white placeholder:text-slate-500'
              }`}
            />
          </div>

        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`group p-5 rounded-2xl border transition-all hover:scale-[1.02] ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                    : theme === 'cyber'
                    ? 'bg-slate-950/80 border-cyan-500/30 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Shield Badge Image */}
                <div className="flex items-center justify-between mb-3">
                  <img
                    src={skill.badgeUrl}
                    alt={`${skill.name} shield badge`}
                    className="h-7 rounded object-contain max-w-[160px]"
                  />
                  <button
                    onClick={() => handleCopyBadge(skill.badgeUrl, skill.name)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      theme === 'light'
                        ? 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                        : 'bg-slate-800/80 text-slate-400 hover:text-white'
                    }`}
                    title="Copy Shield Badge Markdown"
                  >
                    {copiedBadge === skill.name ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Skill Name & Category */}
                <div className="mb-2">
                  <h3 className={`text-base font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    {skill.name}
                  </h3>
                  <span className={`text-xs font-mono font-semibold ${theme === 'light' ? 'text-cyan-700' : 'text-cyan-400'}`}>
                    {skill.category}
                  </span>
                </div>

                {/* Description */}
                <p className={`text-xs mb-4 leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                  {skill.description}
                </p>

                {/* Proficiency Level Bar */}
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className={theme === 'light' ? 'text-slate-600 font-medium' : 'text-slate-400'}>
                      Proficiency
                    </span>
                    <span className={theme === 'light' ? 'text-cyan-700 font-bold' : 'text-cyan-400 font-semibold'}>{skill.level}%</span>
                  </div>
                  <div className={`w-full h-1.5 rounded-full overflow-hidden ${
                    theme === 'light' ? 'bg-slate-200' : 'bg-slate-800'
                  }`}>
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out bg-gradient-to-r from-cyan-400 to-indigo-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 text-sm">No skills found matching "{searchQuery}"</p>
          </div>
        )}

      </div>
    </section>
  );
};
