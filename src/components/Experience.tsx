import React from 'react';
import { Briefcase, Calendar, Terminal, CheckCircle2, Trophy } from 'lucide-react';
import { EXPERIENCES, ACHIEVEMENTS } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative bg-slate-950/40 border-y border-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-1 bg-gradient-to-b from-cyan-400 to-indigo-500 rounded-full" />
          <span className="text-xs font-mono font-semibold tracking-wider text-cyan-400 uppercase">
            04. Experience &amp; Competitions
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 tracking-tight">
          Experience &amp; Achievements
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Work Experience Column */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-cyan-400" />
              <span>Industry Experience</span>
            </h3>

            {EXPERIENCES.map((exp) => (
              <div
                key={exp.company}
                className="p-6 sm:p-7 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-all shadow-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h4 className="text-lg font-bold text-white">
                    {exp.role}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                    <Calendar className="w-3 h-3" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                  <span>{exp.company}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-xs text-slate-400 font-normal">{exp.type}</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {exp.bullets.map((bullet, bIndex) => (
                    <li key={bIndex} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-800/60 flex flex-wrap gap-2">
                  {exp.skillsUsed.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/60 text-slate-300 border border-slate-700/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Achievements & Algorithmic Milestones Column */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Algorithmic Achievements</span>
            </h3>

            <div className="space-y-4">
              {ACHIEVEMENTS.map((item, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-amber-400" />
                      <span>{item.title}</span>
                    </h4>
                    {item.platform && (
                      <span className="text-[11px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                        {item.platform}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    {item.description}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 hover:text-cyan-300 underline underline-offset-2"
                    >
                      <span>View LeetCode Profile</span>
                      <span>&rarr;</span>
                    </a>
                  )}
                </div>
              ))}

              {/* Problem Solving Summary Pill */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/30 to-indigo-950/30 border border-cyan-900/40">
                <div className="text-xs font-semibold text-cyan-300 mb-1">
                  Core Problem-Solving Competencies
                </div>
                <p className="text-[11px] text-slate-300">
                  Data Structures, Recursion, Dynamic Programming, Graph Traversals, Tree Manipulations &amp; Algorithmic Optimization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
