import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineCode, HiOutlineServer, HiOutlineDatabase, HiOutlineTerminal } from 'react-icons/hi';
import { fetchSkills } from '../services/api';

const SKILL_ICON_MAP = {
  HiOutlineCode,
  HiOutlineServer,
  HiOutlineDatabase,
  HiOutlineTerminal,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);
  const [categoriesData, setCategoriesData] = useState(null);

  useEffect(() => {
    fetchSkills().then((data) => {
      if (data && data.length > 0) {
        setCategoriesData(data);
      }
    });
  }, []);

  const defaultCategories = [
    {
      title: 'Frontend Development',
      icon_name: 'HiOutlineCode',
      description: 'Designing elegant, responsive, user-centric interfaces. Proficient in modern CSS layout methods, single-page application architectures, and robust DOM integrations.',
      skills: [
        { name: 'HTML5 / Semantic markup', level: 90 },
        { name: 'CSS3 / Tailwind CSS v4', level: 85 },
        { name: 'JavaScript (ES6+)', level: 85 },
        { name: 'Angular Framework', level: 75 },
      ]
    },
    {
      title: 'Backend Development',
      icon_name: 'HiOutlineServer',
      description: 'Architecting scalable server-side systems, designing RESTful APIs, and implementing business logic in object-oriented and functional scripting environments.',
      skills: [
        { name: 'Node.js Runtime', level: 80 },
        { name: 'Express.js Framework', level: 78 },
        { name: 'PHP / Yii 2 Framework', level: 75 },
        { name: 'Python Programming', level: 75 },
        { name: 'Java Platform', level: 70 },
      ]
    },
    {
      title: 'Database Management',
      icon_name: 'HiOutlineDatabase',
      description: 'Formulating efficient data schemas, executing relational joins, configuring indices, and managing document-oriented databases.',
      skills: [
        { name: 'MongoDB (NoSQL)', level: 80 },
        { name: 'MySQL (Relational)', level: 82 },
      ]
    },
    {
      title: 'Tools & Platforms',
      icon_name: 'HiOutlineTerminal',
      description: 'Streamlining development operations with version control pipelines, configuring workspace integrations, and engineering custom reports.',
      skills: [
        { name: 'Git & GitHub Workflow', level: 88 },
        { name: 'VS Code & CLI Tools', level: 90 },
        { name: 'Power BI Analytics', level: 75 },
      ]
    }
  ];

  const rawCategories = categoriesData || defaultCategories;
  const skillCategories = rawCategories.map((cat, idx) => {
    const iconKey = cat.icon_name || (idx === 0 ? 'HiOutlineCode' : idx === 1 ? 'HiOutlineServer' : idx === 2 ? 'HiOutlineDatabase' : 'HiOutlineTerminal');
    return {
      title: cat.title,
      icon: SKILL_ICON_MAP[iconKey] || HiOutlineCode,
      description: cat.description,
      skills: cat.skills || []
    };
  });

  return (
    <section id="skills" className="relative py-24 border-t border-white/5 bg-dark-bg/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Technical Skills
          </motion.h2>
          <motion.div 
            className="w-24 h-[3px] bg-gradient-primary mx-auto rounded-full"
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        {/* Tabbed Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Tab Selectors */}
          <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
            {skillCategories.map((category, idx) => {
              const Icon = category.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className="relative p-5 rounded-2xl text-left transition-all duration-300 flex items-center gap-4 group cursor-pointer focus:outline-none"
                >
                  {/* Active Slide Background Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeSkillTab"
                      className="absolute inset-0 bg-gradient-primary rounded-2xl -z-10 shadow-[0_4px_20px_rgba(121,44,162,0.3)]"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  {/* Background overlay on hover when not active */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-all duration-200 -z-10" />
                  )}

                  <div className={`p-3 rounded-xl border transition-colors duration-300 ${
                    isActive 
                      ? 'bg-white/10 border-white/20 text-white' 
                      : 'bg-white/5 border-white/5 text-text-secondary group-hover:text-white group-hover:border-white/10'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <span className={`font-bold transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-text-secondary group-hover:text-white'
                  }`}>
                    {category.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Skills Panel */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="glass-card p-8 md:p-10 rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between h-full min-h-[350px]">
              {/* Border accent */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-primary" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8 text-left"
                >
                  {/* Category info */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {skillCategories[activeTab].title}
                    </h3>
                    <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-2xl">
                      {skillCategories[activeTab].description}
                    </p>
                  </div>

                  {/* Skills lists */}
                  <div className="space-y-6">
                    {skillCategories[activeTab].skills.map((skill, skillIdx) => (
                      <div key={skillIdx} className="space-y-2">
                        <div className="flex justify-between items-center text-sm font-semibold">
                          <span className="text-text-primary hover:text-accent transition-colors duration-200">
                            {skill.name}
                          </span>
                          <span className="text-highlight">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Progress Bar Track */}
                        <div className="w-full h-2.5 rounded-full bg-white/5 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-gradient-primary"
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1.2, ease: 'easeOut', delay: skillIdx * 0.05 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
