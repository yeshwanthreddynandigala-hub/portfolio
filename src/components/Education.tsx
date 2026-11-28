import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-1 bg-gradient-to-b from-cyan-400 to-indigo-500 rounded-full" />
          <span className="text-xs font-mono font-semibold tracking-wider text-cyan-400 uppercase">
            05. Academic Journey
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
          Education
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl mb-12">
          Formal academic training in computer science, software engineering, and analytical sciences.
        </p>

        {/* Timeline / Cards */}
        <div className="space-y-6">
          {EDUCATION.map((edu, idx) => (
            <div
              key={edu.institution}
              className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 ${
                idx === 0
                  ? 'bg-slate-900/70 border-cyan-500/30 shadow-lg shadow-cyan-950/20'
                  : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${idx === 0 ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-slate-800 text-slate-400'}`}>
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {edu.institution}
                    </h3>
                    <div className="text-sm font-medium text-slate-300">
                      {edu.degree}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <span className="px-3 py-1 rounded-md text-xs font-mono font-semibold bg-slate-800 text-cyan-300 border border-slate-700">
                    {edu.score}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.period}</span>
                  </div>
                </div>
              </div>

              {edu.details && (
                <p className="text-xs sm:text-sm text-slate-400 mt-3 pt-3 border-t border-slate-800/60 leading-relaxed pl-12">
                  {edu.details}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
