import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Sparkles, ExternalLink, CheckCircle } from 'lucide-react';
import { achievementsData, personalInfo } from '../data/portfolioData';
import { SectionTitle } from './Common';

export const Achievements = () => {
  const iconMap = {
    Code2: Code2,
    Cpu: Cpu,
    Sparkles: Sparkles,
  };

  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          subtitle="Milestones & Excellence"
          title="Achievements & Problem Solving"
          description="Consistent dedication to algorithmic mastery, system optimization, and cutting-edge software engineering."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievementsData.map((item, index) => {
            const Icon = iconMap[item.iconName] || Sparkles;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 flex flex-col justify-between group shadow-lg dark:shadow-xl hover:shadow-cyan-500/5 transition-all"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400 mb-6 group-hover:scale-105 group-hover:border-cyan-500/40 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="text-xs font-mono text-cyan-700 dark:text-cyan-400 uppercase tracking-wider font-semibold">
                    {item.subtitle}
                  </span>
                  
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.link ? (
                  <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800/80">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-mono font-medium text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
                    >
                      <span>{item.linkText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ) : (
                  <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    <CheckCircle className="w-4 h-4" />
                    <span>Continuous Practice & Review</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
