import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Layers, Cpu, Database, CheckCircle, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { SectionTitle } from './Common';

export const About = () => {
  const highlights = [
    {
      title: "Backend Engineering",
      description: "Designing robust, low-latency microservices and RESTful API endpoints utilizing FastAPI, Flask, Pydantic, and SQLAlchemy ORM.",
      icon: Terminal,
      color: "text-cyan-400",
      border: "border-cyan-500/20"
    },
    {
      title: "Machine Learning & MLOps",
      description: "Developing automated model training pipelines, experiment tracking with MLflow, data versioning with DVC, and containerized deployments via Docker on AWS.",
      icon: Cpu,
      color: "text-purple-400",
      border: "border-purple-500/20"
    },
    {
      title: "Database Architecture",
      description: "Modeling schema designs, relational integrity with PostgreSQL, NoSQL integration with MongoDB, and reproducible database migrations with Alembic.",
      icon: Database,
      color: "text-blue-400",
      border: "border-blue-500/20"
    },
    {
      title: "Problem Solving & DSA",
      description: "Active practice on LeetCode with strong intuition in algorithmic efficiency, data structures, and edge-case handling.",
      icon: Layers,
      color: "text-emerald-400",
      border: "border-emerald-500/20"
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          subtitle="Background & Focus"
          title="Architecting Resilient Software"
          description="Bridging deep backend infrastructure with real-world machine learning intelligence."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Detailed Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-base md:text-lg transition-colors"
          >
            <p className="font-semibold text-slate-900 dark:text-white text-xl">
              I am a Computer Science undergraduate driven by creating backend systems that scale gracefully and integrating AI models into practical software solutions.
            </p>
            {personalInfo.aboutDetailed.map((paragraph, index) => (
              <p key={index} className="text-slate-600 dark:text-slate-400 text-sm md:text-base">
                {paragraph}
              </p>
            ))}

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-mono text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors font-medium"
              >
                <span>GitHub Repositories</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-mono text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors font-medium"
              >
                <span>LeetCode Submissions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Cards Grid of Core Strengths */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-white dark:bg-[#0D1322]/80 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 shadow-md dark:shadow-none hover:shadow-lg transition-all group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center mb-4 border ${item.border} group-hover:scale-105 transition-transform`}>
                    <IconComponent className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
