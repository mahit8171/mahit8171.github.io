import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Server, Cpu, Database, Wrench, Code2, Layout, 
  Terminal, CheckCircle, ChevronRight 
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { SectionTitle } from './Common';

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categoryIcons = {
    'Backend Development': Server,
    'Machine Learning': Cpu,
    'Data Science': Terminal,
    'DevOps & Tools': Wrench,
    'Databases': Database,
    'Programming': Code2,
    'Frontend': Layout,
  };

  const categories = ['All', ...Object.keys(skillsData)];

  const filteredCategories = activeCategory === 'All' 
    ? Object.keys(skillsData) 
    : [activeCategory];

  return (
    <section id="skills" className="py-24 relative bg-slate-50/50 dark:bg-[#090D18]/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          subtitle="Engineering Capabilities"
          title="Technology Stack & Tooling"
          description="Categorized tools, frameworks, and technologies leveraged to build scalable backend services and predictive ML systems."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((categoryKey, idx) => {
            const catData = skillsData[categoryKey];
            const Icon = categoryIcons[categoryKey] || Code2;

            return (
              <motion.div
                key={categoryKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-6 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between group shadow-lg dark:shadow-xl"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center border border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400 group-hover:border-cyan-500/40 group-hover:scale-105 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {categoryKey}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-500">
                        {catData.skills.length} core technologies
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {catData.description}
                  </p>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  {catData.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-50 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800/90 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
