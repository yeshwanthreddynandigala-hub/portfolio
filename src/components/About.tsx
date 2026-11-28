import React from 'react';
import { BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-1 bg-gradient-to-b from-cyan-400 to-indigo-500 rounded-full" />
          <span className="text-xs font-mono font-semibold tracking-wider text-cyan-400 uppercase">
            01. Background &amp; Philosophy
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 tracking-tight">
          About Me
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Prose / Story */}
          <div className="lg:col-span-7 space-y-5 text-slate-300 text-base leading-relaxed">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm space-y-4 shadow-sm">
              <p className="text-slate-200 font-medium">
                I am a Computer Science and Engineering undergraduate at the{' '}
                <span className="text-cyan-400 font-semibold">Indian Institute of Technology Patna (IIT Patna)</span>,
                focused on backend systems engineering, reliable distributed services, and AI agent execution security.
              </p>
              <p>
                My passion lies in architecting deterministic, robust software. Rather than relying on superficial abstractions,
                I enjoy digging into the details: how schemas enforce data integrity, how atomic state transitions prevent concurrency bugs,
                and how autonomous AI tools can be mediated through zero-trust policy engines.
              </p>
              <p>
                Through my work on <span className="text-indigo-400 font-semibold">AegisAI</span> (an AI agent security platform)
                and <span className="text-cyan-400 font-semibold">FinTrack</span> (a full-stack expense tracking system with analytics),
                I have gained extensive practical experience building REST APIs, managing database transactions, and writing thorough
                automated test suites.
              </p>
              <p className="text-slate-400 text-sm italic border-l-2 border-slate-700 pl-3">
                "I believe in grounded, verifiable software engineering—learning through building real systems, testing edge cases rigorously,
                and holding projects to production-grade reliability standards."
              </p>
            </div>

            {/* Core CS Interests Tags */}
            <div className="pt-2">
              <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-3">
                Primary Engineering Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_INFO.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/60 border border-slate-700/70 text-slate-200 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Core Principles & Highlights Sidebar */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2">
              Engineering Pillars
            </h3>

            {PERSONAL_INFO.corePrinciples.map((principle, index) => (
              <div
                key={principle.title}
                className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-all group"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-5 h-5 rounded-md bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-xs font-mono font-bold group-hover:bg-cyan-500/20 transition-colors">
                    {index + 1}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                    {principle.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed pl-7">
                  {principle.description}
                </p>
              </div>
            ))}

            {/* Education Quick Card */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/30 to-slate-900/60 border border-indigo-900/40">
              <div className="flex items-center gap-2 text-indigo-400 mb-1">
                <BookOpen className="w-4 h-4" />
                <span className="text-xs font-semibold">Academic Foundation</span>
              </div>
              <p className="text-xs text-slate-300">
                IIT Patna CSE ('28) • Strong coursework in DSA, DBMS, OS, Computer Networks &amp; OOP.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
