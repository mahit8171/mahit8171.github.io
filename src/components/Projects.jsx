import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Server, Cpu, Database, CheckCircle2, Star, Layers } from 'lucide-react';
import { Github } from './SocialIcons';
import { projectsData } from '../data/portfolioData';
import { SectionTitle, Badge } from './Common';

export const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filterOptions = ['All', 'Machine Learning & MLOps', 'Backend & APIs', 'Full-Stack'];

  const filteredProjects = projectsData.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'Machine Learning & MLOps') {
      return project.category.includes('Machine Learning') || project.category.includes('MLOps') || project.category.includes('NLP');
    }
    if (filter === 'Backend & APIs') {
      return project.category.includes('Backend') || project.techStack.includes('FastAPI');
    }
    if (filter === 'Full-Stack') {
      return project.category.includes('Full-Stack') || project.category.includes('Frontend');
    }
    return true;
  });

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          subtitle="Featured Engineering"
          title="Production-Grade Projects"
          description="Detailed overview of backend microservices, end-to-end MLOps pipelines, and full-stack software built with Python and modern web technologies."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                filter === opt
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col justify-between rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-2xl hover:shadow-cyan-500/5 transition-all duration-300 overflow-hidden group shadow-lg"
              >
                <div>
                  {/* Card Header Top Banner */}
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-200 dark:border-cyan-500/20 font-medium">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-500/20 font-medium">
                          <Star className="w-3 h-3 fill-amber-500 dark:fill-amber-400" />
                          <span>Featured</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1 font-medium">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Highlights / Bullet points */}
                  <div className="px-6 py-2 space-y-2">
                    {project.highlights.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Tech Badges & GitHub Button */}
                <div className="p-6 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Link */}
                  <div className="pt-2 flex items-center justify-between">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-black dark:hover:text-white border border-slate-300 dark:border-slate-700/80 transition-all group-hover:border-cyan-500/40"
                    >
                      <Github className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                      <span>GitHub Repository</span>
                    </a>

                    <span className="text-[11px] font-mono text-slate-500">
                      Production Ready
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
