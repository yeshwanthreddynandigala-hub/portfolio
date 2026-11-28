import React from 'react';
import { Github, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-1 bg-gradient-to-b from-cyan-400 to-indigo-500 rounded-full" />
          <span className="text-xs font-mono font-semibold tracking-wider text-cyan-400 uppercase">
            03. Engineered Systems
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
              Featured Projects
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl">
              Systems built with a focus on reliability, concurrency control, data integrity, and autonomous agent security.
            </p>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-slate-400">
            <span>Source code verified from repositories</span>
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-12">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="rounded-2xl bg-slate-900/60 border border-slate-800/90 overflow-hidden hover:border-slate-700 transition-all duration-300 shadow-lg shadow-black/20 group"
            >
              <div className="p-6 sm:p-8 lg:p-10">
                {/* Header row: Badge, Category, Links */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {project.badge}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      Project 0{idx + 1}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono text-slate-300 bg-slate-800/80 hover:bg-slate-700 hover:text-white border border-slate-700/60 transition-colors"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-sm shadow-cyan-500/20 transition-all"
                        aria-label={`View live demo of ${project.title}`}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-4xl">
                  {project.description}
                </p>

                {/* Metrics / Key Stats Strip (if any) */}
                {project.stats && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 p-4 rounded-xl bg-slate-950/50 border border-slate-800/80">
                    {project.stats.map((stat) => (
                      <div key={stat.label} className="text-left">
                        <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                          {stat.label}
                        </div>
                        <div className="text-sm sm:text-base font-bold text-slate-100 font-mono mt-0.5">
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Key Engineered Features */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Architectural &amp; Implemented Features
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {project.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology Badges */}
                <div className="pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-slate-400 mr-2">Technologies:</span>
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-800/70 text-slate-300 border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
