import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineExternalLink, HiX, HiPlus } from 'react-icons/hi';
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
      title: 'Jo Electronices',
      subtitle: 'AI-Assisted Multi-Platform ERP Management System',
      desc: 'A complete multi-platform ERP system built for Jo Electronices using AI-assisted software development workflows. Shares a unified Django REST Framework + PostgreSQL backend across React Web, Flutter Android, and Electron Desktop clients with offline SQLite storage and automatic synchronization.',
      tags: ['React.js', 'Bootstrap 5', 'Django REST', 'PostgreSQL', 'Flutter', 'Electron', 'SQLite'],
      features: [
        'Customer Management & Product/Inventory Management',
        'Billing, Invoice Generation & WhatsApp PDF Sharing',
        'Barcode Generation and Scanning (JsBarcode)',
        'DTH Complaint Management & Income/Expense Tracking',
        'React Web, Flutter Android & Electron Desktop Applications',
        'Offline SQLite Database with Automatic Idempotent Synchronization'
      ],
      details: {
        architecture: 'Unified Django 5 + Django REST Framework + PostgreSQL backend with SimpleJWT authentication and OpenAPI documentation. Serves a React 18 + Vite + Bootstrap 5 web app, a Flutter Android app (sqflite offline queue), and an Electron desktop app (sql.js offline queue with 15-second background sync).',
        learnings: 'Developed using AI coding assistance and AI-assisted development workflows. Engineered idempotent client_tx_id synchronization to prevent duplicate transactions across offline mobile and desktop clients.'
      },
      liveLink: '#',
      githubLink: '#',
      color: 'from-accent/25 via-primary/15 to-highlight/10'
    },
    {
      id: 1,
      title: 'Movie Clips',
      subtitle: 'AI-Assisted Video Processing and Editing Application',
      desc: 'A full-stack video processing and clip-splitting web application developed using AI-assisted software development workflows. Powered by React.js 18 + Vite and Django 5 + FFmpeg with zero-loss stream copying, interactive crop selection, and role-based access control.',
      tags: ['React.js', 'Vite', 'Django REST', 'FFmpeg', 'SQLite', 'Chart.js'],
      features: [
        'Video Upload, Processing & Video Preview',
        'Video Cropping & Interactive Crop Area Selection',
        'Clip Extraction & Video Editing Workflow',
        'Zero-Loss Stream Copying & Export via FFmpeg',
        'Role-Based Access Control & Ephemeral Temp Storage'
      ],
      details: {
        architecture: 'React.js 18 + Vite frontend with Axios and Chart.js telemetry, connected to a Django 5 + Django REST Framework + SQLite backend executing FFmpeg stream copying (-c copy) and background worker threads.',
        learnings: 'Developed using AI coding assistance and AI-assisted development workflows. Designed ephemeral temporary storage (media/temp/<session-uuid>/) with automatic cleanup so large video files never bloat the database.'
      },
      liveLink: '#',
      githubLink: '#',
      color: 'from-primary/20 via-secondary/10 to-accent/5'
    },
    {
      id: 2,
      title: 'Daily Planner',
      subtitle: 'AI-Assisted Smart Task Management Application',
      desc: 'A cross-platform smart task management and productivity application developed using AI-assisted software development workflows. Combines a FastAPI + SQLAlchemy (SQLite) backend with a React web interface, Capacitor mobile wrapper, and a native Flutter Android app.',
      tags: ['React.js', 'FastAPI', 'Python', 'SQLAlchemy', 'SQLite', 'Flutter', 'Capacitor'],
      features: [
        'Daily Task Management & Calendar-Based Scheduling',
        'Task Reminders, Push Notifications & Custom Notification Timing',
        'Smart Productivity Scoring & Previous-Week Task Suggestions',
        'Native Flutter Android Application & Capacitor Mobile Wrapper',
        'Offline Task Storage & Automatic Data Synchronization'
      ],
      details: {
        architecture: 'FastAPI async REST API with SQLAlchemy 2.0 ORM and SQLite database, paired with a React + Vite web frontend, Capacitor Android wrapper, and a native Flutter Android application.',
        learnings: 'Developed using AI coding assistance and AI-assisted development workflows. Implemented offline task persistence, custom notification timing, and multi-format report exports (Excel, CSV, PDF).'
      },
      liveLink: 'https://daily-task-scheduler-vqog.onrender.com/',
      githubLink: '#',
      color: 'from-secondary/20 via-accent/10 to-highlight/5'
    },
    {
      id: 3,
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
