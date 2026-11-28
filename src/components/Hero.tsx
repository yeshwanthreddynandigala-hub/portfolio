import React from 'react';
import { ArrowRight, FileDown, Mail, Github, Linkedin, Terminal, Shield, Database, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -top-10 right-10 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none" />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-xs text-slate-300 mb-8 shadow-sm hover:border-cyan-500/50 transition-colors">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[12px] text-cyan-300">IIT Patna</span>
          <span className="text-slate-500">•</span>
          <span>B.Tech Computer Science &amp; Engineering ('28)</span>
        </div>

        {/* Name Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6">
          <span className="block text-slate-100">{PERSONAL_INFO.name}</span>
          <span className="block mt-2 text-2xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {PERSONAL_INFO.tagline}
          </span>
        </h1>

        {/* Introduction Paragraph */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-slate-300/90 leading-relaxed font-normal mb-10">
          {PERSONAL_INFO.bio}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12">
          {/* View Projects Button */}
          <button
            onClick={() => scrollTo('projects')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all duration-200"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Download Resume Button */}
          <a
            href={PERSONAL_INFO.resumeUrl}
            download="Yeshwanth_Reddy_Nandigala_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <FileDown className="w-4 h-4 text-cyan-400" />
            <span>Download Resume</span>
          </a>

          {/* Contact Me Button */}
          <button
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-200"
          >
            <Mail className="w-4 h-4 text-indigo-400" />
            <span>Contact Me</span>
          </button>
        </div>

        {/* Social Links & Quick Profiles */}
        <div className="flex items-center justify-center gap-4 text-slate-400 mb-14">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-slate-600 hover:text-white transition-all text-xs font-mono"
            aria-label="GitHub profile"
          >
            <Github className="w-4 h-4 text-slate-200" />
            <span>GitHub</span>
          </a>

          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-slate-600 hover:text-cyan-400 transition-all text-xs font-mono"
            aria-label="LinkedIn profile"
          >
            <Linkedin className="w-4 h-4 text-[#0077b5]" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PERSONAL_INFO.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 hover:border-slate-600 hover:text-amber-400 transition-all text-xs font-mono"
            aria-label="LeetCode profile"
          >
            <Terminal className="w-4 h-4 text-amber-500" />
            <span>LeetCode</span>
          </a>
        </div>

        {/* Engineering Highlights Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto pt-6 border-t border-slate-800/80">
          <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/60 flex items-center justify-center gap-3">
            <Shield className="w-5 h-5 text-cyan-400 shrink-0" />
            <div className="text-left">
              <div className="text-xs font-bold text-slate-200">Zero-Trust &amp; AI Security</div>
              <div className="text-[11px] text-slate-400">Tool Mediation &amp; HITL Workflows</div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/60 flex items-center justify-center gap-3">
            <Database className="w-5 h-5 text-indigo-400 shrink-0" />
            <div className="text-left">
              <div className="text-xs font-bold text-slate-200">Backend &amp; Schema Integrity</div>
              <div className="text-[11px] text-slate-400">FastAPI, Flask, PostgreSQL</div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/60 flex items-center justify-center gap-3">
            <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="text-left">
              <div className="text-xs font-bold text-slate-200">Automated Testing</div>
              <div className="text-[11px] text-slate-400">69 Pytest Tests Passing</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
