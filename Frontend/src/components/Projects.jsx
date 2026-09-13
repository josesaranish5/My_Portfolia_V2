import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineExternalLink, HiX, HiPlus } from 'react-icons/hi';
import { FiGithub } from 'react-icons/fi';
import { fetchProjects } from '../services/api';

export default function Projects() {
  const [activeProjectDetail, setActiveProjectDetail] = useState(null);
  const [projectsData, setProjectsData] = useState(null);

  useEffect(() => {
    fetchProjects().then((data) => {
      if (data && data.length > 0) setProjectsData(data);
    });
  }, []);

  const defaultProjects = [
    {
      id: 0,
      title: 'Expense Tracker',
      subtitle: 'Personal Finance & Analytics Platform',
      desc: 'A comprehensive full-stack personal finance and expense management platform with real-time analytics, budgeting systems, unified ledgers, and automated recurring transaction tracking.',
      tags: ['Django REST', 'React.js', 'Chart.js', 'Python', 'TailwindCSS', 'PostgreSQL'],
      features: [
        'Financial Dashboard: Real-time income vs. expense analytics, dual account tracking (Wallet vs Bank), spending trend charts & health score metrics.',
        'Income & Expense Management: Full CRUD tracking with categorization, payment method assignment & running account balance calculations.',
        'Unified Transaction Ledger: Single searchable transaction history including income, expenses, and inter-account transfers (/convert/).',
        'Budgeting System: Monthly budget setup per category with visual spending limits & progress indicators.',
        'Smart Recurring Transactions: Automated generation of due items with smart confirmation/skip UI workflow.',
        'Reports & Auth: Analytical export capabilities (JSON/CSV backup & restore) & session-based Django REST authentication (/api/v2/auth/).'
      ],
      details: {
        architecture: 'Financial Dashboard: Real-time income vs. expense analytics. Dual account tracking (Wallet vs Bank balances). Daily spending trend charts, category breakdown pie/bar charts, and financial health score metrics.\n\nIncome & Expense Management: Full CRUD tracking for income and expense transactions. Categorization, payment method assignment, and running account balance calculations.\n\nUnified Transaction Ledger: Single searchable transaction history including income, expenses, and inter-account transfers/conversions (/convert/).\n\nBudgeting System: Monthly budget setup per category with visual spending limits and progress indicators.',
        learnings: 'Smart Recurring Transactions: Automated generation of due recurring income and expense items. Smart confirmation/skip UI workflow for pending items.\n\nReports & Data Management: Analytical export capabilities (JSON / CSV backup and restore options).\n\nAuthentication & Profile Management: Session-based Django REST authentication (/api/v2/auth/login/, /api/v2/auth/logout/) with profile settings.'
      },
      liveLink: 'https://expense-tracker-new-12rs.onrender.com/',
      githubLink: 'https://expense-tracker-new-12rs.onrender.com/',
      color: 'from-accent/25 via-primary/15 to-highlight/10'
    },
    {
      id: 1,
      title: 'Health Bridge',
      subtitle: 'Healthcare Web Application',
      desc: 'A comprehensive healthcare coordination platform connecting patients, hospitals, and blood donors across Tamil Nadu. Built to streamline critical medical requests and real-time donor availability.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
      features: [
        'Hospital facility & services directory',
        'Real-time blood donation request board',
        'SMS/email alert system for matched donors'
      ],
      details: {
        architecture: 'MERN stack model (MongoDB, Express, Node.js) representing a stateless API layout, serving fully responsive native HTML/CSS/JS frontend views.',
        learnings: 'Formulated custom index-based location-query parameters to filter and return the nearest blood donors based on request postal codes. Solved synchronization issues on the donor dashboard.'
      },
      liveLink: '#',
      githubLink: '#',
      color: 'from-primary/20 via-secondary/10 to-accent/5'
    },
    {
      id: 2,
      title: 'Threat Zone Calculator',
      subtitle: 'Explosion Risk Analyst (SIH 2023)',
      desc: 'Real-time hazard dispersion calculation system built for oil and gas handling facilities. Simulates gas releases and defines safe exclusion boundaries under meteorological conditions.',
      tags: ['Python', 'React.js', 'Flask', 'Power BI', 'GIS Maps'],
      features: [
        'Blast threshold & dispersion modeling',
        'Risk contour overlays on active maps',
        'Integrated safety reports & alerts'
      ],
      details: {
        architecture: 'Python Flask micro-service executing chemical expansion and dispersion scripts, integrated with a React.js client interface mapping zones on Leaflet GIS maps.',
        learnings: 'Translated heavy mathematical blast equations (overpressure threshold models) into micro-second Python routines. Handled real-time visual rendering of threat envelopes over maps.'
      },
      liveLink: '#',
      githubLink: '#',
      color: 'from-secondary/20 via-accent/10 to-highlight/5'
    }
  ];

  const rawProjects = projectsData || defaultProjects;
  const projects = rawProjects.map((p, idx) => ({
    id: p.id !== undefined ? p.id : idx,
    title: p.title,
    subtitle: p.subtitle,
    desc: p.desc,
    tags: Array.isArray(p.tags) ? p.tags : (typeof p.tags === 'string' ? JSON.parse(p.tags) : []),
    features: Array.isArray(p.features) ? p.features : (typeof p.features === 'string' ? JSON.parse(p.features) : []),
    details: p.details || {
      architecture: p.details_architecture || '',
      learnings: p.details_learnings || ''
    },
    liveLink: p.live_link || p.liveLink || '#',
    githubLink: p.github_link || p.githubLink || '#',
    color: p.gradient_color || p.color || 'from-accent/25 via-primary/15 to-highlight/10'
  }));

  return (
    <section id="projects" className="relative py-24 border-t border-white/5 bg-dark-bg/10">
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
            Featured Projects
          </motion.h2>
          <motion.div 
            className="w-24 h-[3px] bg-gradient-primary mx-auto rounded-full"
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((proj) => (
            <motion.div
              key={proj.id}
              className="glass-card rounded-[2.5rem] p-8 flex flex-col justify-between h-full relative overflow-hidden group min-h-[480px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: proj.id * 0.15 }}
            >
              {/* Background Glow */}
              <div className={`absolute -inset-px bg-gradient-to-br ${proj.color} opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-500 -z-10`} />

              <div>
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-highlight text-xs font-semibold uppercase tracking-wider">
                      {proj.subtitle}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-accent transition-colors duration-200">
                      {proj.title}
                    </h3>
                  </div>
                  
                  {/* Icons Links */}
                  <div className="flex items-center gap-3">
                    <a
                      href={proj.githubLink}
                      target={proj.githubLink.startsWith('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (!proj.githubLink || proj.githubLink === '#') e.preventDefault();
                      }}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-gradient-primary hover:text-white transition-colors duration-200 text-text-secondary border border-white/5 hover:border-transparent cursor-pointer"
                      title="GitHub Repository"
                    >
                      <FiGithub className="w-5 h-5" />
                    </a>
                    <a
                      href={proj.liveLink}
                      target={proj.liveLink.startsWith('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (!proj.liveLink || proj.liveLink === '#') e.preventDefault();
                      }}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-gradient-primary hover:text-white transition-colors duration-200 text-text-secondary border border-white/5 hover:border-transparent cursor-pointer"
                      title="Live Demo"
                    >
                      <HiOutlineExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <p className="text-text-secondary text-sm md:text-base mb-6 leading-relaxed text-left">
                  {proj.desc}
                </p>

                {/* Key Features List */}
                <div className="mb-6 text-left">
                  <h4 className="text-xs font-semibold uppercase text-accent tracking-wider mb-3">
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {proj.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start text-sm text-text-secondary">
                        <span className="text-highlight mr-2">•</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tags and CTA Buttons */}
              <div className="mt-8">
                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {proj.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-lg text-xs font-semibold font-mono text-white bg-white/5 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setActiveProjectDetail(proj.id)}
                    className="py-3 px-4 rounded-xl text-center text-sm font-semibold text-white bg-gradient-primary hover:opacity-95 transition-all shadow-[0_4px_15px_rgba(121,44,162,0.3)] cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none"
                  >
                    <HiPlus className="w-4 h-4" />
                    View Details
                  </button>
                  <a
                    href={proj.liveLink}
                    target={proj.liveLink.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!proj.liveLink || proj.liveLink === '#') e.preventDefault();
                    }}
                    className="py-3 px-4 rounded-xl text-center text-sm font-semibold text-text-primary border border-white/10 hover:border-accent hover:text-accent transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <HiOutlineExternalLink className="w-4 h-4" />
                    {proj.liveLink.startsWith('http') ? 'Live Demo' : 'GitHub Repo'}
                  </a>
                </div>
              </div>

              {/* Advanced Slide-up Details Modal Panel */}
              <AnimatePresence>
                {activeProjectDetail === proj.id && (
                  <motion.div
                    className="absolute inset-0 bg-[#171726]/98 backdrop-blur-md p-8 flex flex-col justify-between z-20 text-left border border-accent/20 rounded-[2.5rem]"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 30, stiffness: 250 }}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <h4 className="text-xl font-bold text-white">
                          {proj.title} <span className="text-accent text-sm block font-semibold">{proj.subtitle}</span>
                        </h4>
                        <button
                          onClick={() => setActiveProjectDetail(null)}
                          className="p-2 rounded-full bg-white/5 hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer focus:outline-none"
                        >
                          <HiX className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <h5 className="text-xs uppercase font-extrabold text-highlight tracking-widest mb-2">
                            Key Features & System Architecture
                          </h5>
                          <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
                            {proj.details.architecture}
                          </p>
                        </div>

                        <div>
                          <h5 className="text-xs uppercase font-extrabold text-highlight tracking-widest mb-2">
                            Reports, Auth & Workflows
                          </h5>
                          <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
                            {proj.details.learnings}
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveProjectDetail(null)}
                      className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-center text-sm font-semibold hover:bg-gradient-primary hover:border-transparent hover:text-white transition-all duration-300 cursor-pointer focus:outline-none"
                    >
                      Return to Project Card
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
