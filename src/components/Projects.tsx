import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { Rocket, ExternalLink, Github, Sparkles, X, Check, Eye } from 'lucide-react';

interface ProjectsProps {
  theme: 'dark' | 'light' | 'cyber';
}

export const Projects: React.FC<ProjectsProps> = ({ theme }) => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeTab === 'All') return true;
    return p.category === activeTab;
  });

  return (
    <section className="py-16 sm:py-24 relative" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-3">
            <Rocket className="w-3.5 h-3.5 text-emerald-400" />
            <span>🚀 Featured Projects</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'light' ? 'text-slate-900' : 'text-white'
          }`}>
            Selected Work & Experiments
          </h2>
          <p className={`mt-3 text-base ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
            Explore real-world web apps, cross-platform mobile prototypes, and educational tooling built by Bibek Adhikari.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === cat
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md shadow-emerald-500/20'
                  : theme === 'light'
                  ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className={`group flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1.5 ${
                theme === 'light'
                  ? 'bg-white border-slate-200 shadow-sm hover:shadow-xl'
                  : theme === 'cyber'
                  ? 'bg-slate-950/80 border-cyan-500/30 hover:border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 shadow-lg'
              }`}
            >
              {/* Project Card Image & Hover Overlay */}
              <div className="relative h-48 overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
                
                {/* Badge Category */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-900/80 backdrop-blur-md text-cyan-300 border border-cyan-500/30">
                  {project.category}
                </span>

                {project.demoUrl && (
                  <span className="absolute bottom-3 left-3 right-3 px-3 py-1 rounded-lg text-[11px] font-mono text-slate-300 bg-slate-950/85 backdrop-blur-md border border-slate-800 flex items-center justify-between truncate">
                    <span className="truncate">{project.demoUrl.replace('https://', '')}</span>
                    <ExternalLink className="w-3 h-3 text-emerald-400 shrink-0 ml-1" />
                  </span>
                )}

                {project.featured && !project.demoUrl && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Featured
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className={`text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors ${
                  theme === 'light' ? 'text-slate-900' : 'text-white'
                }`}>
                  {project.title}
                </h3>

                <p className={`text-sm mb-4 line-clamp-2 flex-1 ${
                  theme === 'light' ? 'text-slate-600' : 'text-slate-300'
                }`}>
                  {project.description}
                </p>

                {/* Key Highlights */}
                <ul className="space-y-1.5 mb-5 text-xs">
                  {project.highlights.slice(0, 2).map((h, i) => (
                    <li key={i} className={`flex items-start gap-1.5 ${
                      theme === 'light' ? 'text-slate-700 font-medium' : 'text-slate-400'
                    }`}>
                      <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono border ${
                        theme === 'light'
                          ? 'bg-slate-100 text-slate-800 border-slate-200 font-medium'
                          : 'bg-slate-800 text-slate-300 border-slate-700/60'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card Footer Actions */}
                <div className={`pt-4 border-t flex items-center justify-between gap-2 ${
                  theme === 'light' ? 'border-slate-100' : 'border-slate-800/80'
                }`}>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className={`text-xs font-semibold flex items-center gap-1 transition-colors ${
                      theme === 'light' ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-2 rounded-lg transition-colors ${
                          theme === 'light'
                            ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white'
                        }`}
                        title="View GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm ${
                          theme === 'light'
                            ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-300'
                            : 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border-emerald-500/30'
                        }`}
                        title={`Visit Live App: ${project.demoUrl}`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Site</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`relative w-full max-w-2xl border rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col ${
                  theme === 'light'
                    ? 'bg-white border-slate-200 text-slate-900'
                    : 'bg-slate-900 border-slate-800 text-white'
                }`}
              >
                {/* Header Image */}
                <div className="relative h-56 bg-slate-950">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 text-white hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 overflow-y-auto space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 border border-cyan-500/30 font-semibold">
                      {selectedProject.category}
                    </span>
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-cyan-600 hover:underline flex items-center gap-1 font-medium"
                      >
                        <span>{selectedProject.demoUrl}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    {selectedProject.title}
                  </h3>

                  <p className={`text-sm leading-relaxed ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                    {selectedProject.fullDescription}
                  </p>

                  <div>
                    <h4 className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                      theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                    }`}>
                      Key Capabilities & Highlights
                    </h4>
                    <ul className={`space-y-2 text-xs ${theme === 'light' ? 'text-slate-800' : 'text-slate-300'}`}>
                      {selectedProject.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                      theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                    }`}>
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((t) => (
                        <span
                          key={t}
                          className={`px-3 py-1 rounded-lg text-xs font-mono border ${
                            theme === 'light'
                              ? 'bg-slate-100 text-slate-800 border-slate-200 font-medium'
                              : 'bg-slate-800 text-slate-200 border-slate-700'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className={`p-4 border-t flex items-center justify-end gap-3 ${
                  theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/80 border-slate-800'
                }`}>
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                        theme === 'light'
                          ? 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                          : 'bg-slate-800 hover:bg-slate-700 text-white'
                      }`}
                    >
                      <Github className="w-4 h-4" />
                      <span>View GitHub Code</span>
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white flex items-center gap-2 shadow-md"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Live Site</span>
                    </a>
                  )}
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
