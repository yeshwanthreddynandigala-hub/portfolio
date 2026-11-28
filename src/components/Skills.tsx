import React from 'react';
import { Code, Server, Layout, Database, Wrench, Shield, CheckCircle } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-5 h-5 text-cyan-400" />;
      case 'Server':
        return <Server className="w-5 h-5 text-indigo-400" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-purple-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      case 'Shield':
        return <Shield className="w-5 h-5 text-rose-400" />;
      default:
        return <Code className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative bg-slate-950/40 border-y border-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-1 bg-gradient-to-b from-cyan-400 to-indigo-500 rounded-full" />
          <span className="text-xs font-mono font-semibold tracking-wider text-cyan-400 uppercase">
            02. Technical Toolkit
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
          Technical Skills
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl mb-12">
          Structured toolkit focused on systems engineering, robust backend services, secure architectures, and verifiable full-stack development.
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700/90 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-cyan-500/5 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 group-hover:scale-105 transition-transform">
                    {getCategoryIcon(category.iconName)}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                        skill.highlight
                          ? 'bg-slate-800/90 text-cyan-300 border border-cyan-500/30 font-medium'
                          : 'bg-slate-800/40 text-slate-300 border border-slate-700/50 hover:border-slate-600'
                      }`}
                    >
                      {skill.highlight && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Subtle Accent */}
              <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>{category.skills.length} core competencies</span>
                <CheckCircle className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-500/70 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
