import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, Building, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { SectionTitle } from './Common';

export const Education = () => {
  return (
    <section id="education" className="py-24 relative bg-slate-50/50 dark:bg-[#090D18]/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          subtitle="Academic Foundation"
          title="Education & Qualifications"
          description="Formal computer science, engineering, and analytical background."
        />

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Timeline Bar */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500/20 hidden sm:block"></div>

          <div className="space-y-8 sm:space-y-12">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={item.degree}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline center node dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 w-5 h-5 rounded-full bg-white dark:bg-[#080B14] border-2 border-cyan-500 dark:border-cyan-400 hidden sm:flex items-center justify-center z-10 shadow-lg shadow-cyan-500/40 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400"></span>
                  </div>

                  {/* Spacer for desktop layout */}
                  <div className="hidden sm:block sm:w-1/2"></div>

                  {/* Content Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`w-full sm:w-1/2 ${
                      isEven ? 'sm:pr-10' : 'sm:pl-10'
                    }`}
                  >
                    <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 shadow-lg transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-500/20">
                          <Award className="w-3.5 h-3.5" />
                          {item.score}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                        {item.degree}
                      </h3>
                      
                      <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-medium mb-3">
                        <Building className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                        <span>{item.institution}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.details}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
