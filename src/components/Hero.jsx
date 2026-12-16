import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Mail, Terminal, Database, Cpu, Server, MapPin, 
  CheckCircle2, Sparkles, ExternalLink, Download, FileText, Code2, Layers
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background Accent Spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-purple-600/15 blur-[140px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/60 shadow-lg transition-colors"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                Available for Software Engineering & ML Roles
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] transition-colors">
                Hi, I'm{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-cyan-600 via-blue-600 via-purple-600 to-cyan-600 dark:from-cyan-400 dark:via-blue-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent animate-shimmer font-black tracking-tight drop-shadow-[0_0_25px_rgba(0,240,255,0.3)]">
                    {personalInfo.name}
                  </span>
                  {/* Subtle pulsing underline bar */}
                  <motion.span
                    className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"
                    animate={{ scaleX: [0.95, 1.05, 0.95], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-800 dark:text-slate-300 transition-colors">
                {personalInfo.headline}
              </p>
            </motion.div>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl transition-colors"
            >
              {personalInfo.shortBio}
            </motion.p>

            {/* Location & Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600 dark:text-slate-400 pt-1 transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>{personalInfo.location}</span>
              </div>
              <span className="text-slate-400 dark:text-slate-700">•</span>
              <div className="flex items-center gap-1.5">
                <Server className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Python & FastAPI</span>
              </div>
              <span className="text-slate-400 dark:text-slate-700">•</span>
              <div className="flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>ML & MLOps</span>
              </div>
            </motion.div>

            {/* CTA Buttons - Including Resume Download */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5 pt-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                download="Mohit_Kumar_Resume.pdf"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm text-cyan-700 dark:text-cyan-300 bg-cyan-100 dark:bg-cyan-500/10 hover:bg-cyan-200 dark:hover:bg-cyan-500/20 border border-cyan-300 dark:border-cyan-500/30 hover:border-cyan-400 shadow-lg shadow-cyan-500/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700/80 hover:border-slate-400 dark:hover:border-slate-600 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Mail className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Quick Metrics Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="pt-4 grid grid-cols-3 gap-3 max-w-lg border-t border-slate-200 dark:border-slate-800/80 transition-colors"
            >
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/60 shadow-sm transition-colors">
                <span className="block text-xl font-extrabold text-cyan-600 dark:text-cyan-400">6+</span>
                <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Featured Projects</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/60 shadow-sm transition-colors">
                <span className="block text-xl font-extrabold text-blue-600 dark:text-blue-400">FastAPI</span>
                <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Core Specialty</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/60 shadow-sm transition-colors">
                <span className="block text-xl font-extrabold text-purple-600 dark:text-purple-400">MLOps</span>
                <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Docker & AWS</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Visual Profile Showcase & Interactive Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex flex-col items-center"
            >
              {/* Decorative Ambient Aura */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-cyan-500/25 via-blue-500/20 to-purple-600/25 blur-2xl opacity-75"></div>
              
              {/* Card Container */}
              <div className="relative w-full rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800/90 shadow-2xl overflow-hidden p-6 transition-colors">
                
                {/* Profile Avatar Showcase with Rotating Rings */}
                <div className="relative flex flex-col items-center text-center pb-6 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
                  <div className="relative group p-6 sm:p-8 flex items-center justify-center my-2">
                    
                    {/* Outer Rotating Cyber Tech Ring */}
                    <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border-2 border-dashed border-cyan-500/40 animate-spin-slow pointer-events-none"></div>

                    {/* Middle Counter-Rotating Gradient Ring */}
                    <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border-2 border-purple-500/40 border-t-cyan-400 border-b-blue-500 animate-spin-reverse-slow pointer-events-none"></div>

                    {/* Outer Glowing Pulsing Ambient Aura */}
                    <div className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-cyan-500/35 via-blue-500/25 to-purple-600/35 blur-xl group-hover:blur-2xl transition-all"></div>

                    {/* Center Circular Profile Avatar Container (Significantly Enlarged) */}
                    <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden border-2 border-cyan-400/90 bg-[#0A0F1E] shadow-2xl shadow-cyan-500/30 z-10 group-hover:scale-105 transition-transform duration-500">
                      <img 
                        src={personalInfo.profileImage} 
                        alt={personalInfo.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Orbiting Tech Particles/Dots */}
                    <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full animate-spin-slow pointer-events-none">
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#00F0FF]"></span>
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-purple-500 shadow-[0_0_12px_#8B5CF6]"></span>
                    </div>

                    {/* Status Badge on Avatar */}
                    <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 bg-slate-950/95 p-2 rounded-full border border-slate-700 shadow-xl z-20">
                      <div className="w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-950 animate-pulse"></div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-4 flex items-center justify-center gap-2 transition-colors">
                    <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-600 dark:from-white dark:via-slate-100 dark:to-cyan-200 bg-clip-text text-transparent">
                      {personalInfo.name}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-ping"></span>
                  </h3>
                  <p className="text-sm font-mono text-cyan-600 dark:text-cyan-400 mt-1">
                    Python Backend & ML Engineer
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    B.Tech CSE • University of Lucknow (CGPA: 8.00)
                  </p>
                </div>

                {/* Architecture & Engineering Highlights */}
                <div className="pt-5 space-y-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/60 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <Server className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                      <span className="text-slate-800 dark:text-slate-200 font-medium">RESTful API Design</span>
                    </div>
                    <span className="text-[10px] text-cyan-700 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-300 dark:border-cyan-500/20">FastAPI</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/60 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <Cpu className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-slate-800 dark:text-slate-200 font-medium">ML Pipelines & Inference</span>
                    </div>
                    <span className="text-[10px] text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-500/10 px-2 py-0.5 rounded border border-purple-300 dark:border-purple-500/20">MLflow / AWS</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/60 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <Database className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-slate-800 dark:text-slate-200 font-medium">Data & ORM Layer</span>
                    </div>
                    <span className="text-[10px] text-blue-700 dark:text-blue-400 bg-blue-100 dark:bg-blue-500/10 px-2 py-0.5 rounded border border-blue-300 dark:border-blue-500/20">PostgreSQL</span>
                  </div>
                </div>

                {/* Footer CTA inside Profile Card */}
                <div className="mt-4 pt-3 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800/80 transition-colors">
                  <a 
                    href={personalInfo.resumeUrl}
                    download="Mohit_Kumar_Resume.pdf"
                    className="inline-flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors font-medium"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Mohit_Kumar_Resume.pdf</span>
                  </a>

                  <a 
                    href={personalInfo.leetcode} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 flex items-center gap-1 transition-colors font-medium"
                  >
                    LeetCode <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
