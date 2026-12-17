import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { HiAcademicCap, HiUserGroup, HiCode, HiChevronDown } from 'react-icons/hi';
import { FaTrophy } from 'react-icons/fa';
import { fetchAbout, fetchEducation } from '../services/api';

const ICON_MAP = {
  HiAcademicCap,
  FaTrophy,
  HiUserGroup,
  HiCode,
};

// Animated Counter hook
function useCounter(target, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCard({ icon: IconOrStr, title, desc, stat, suffix = '', delay }) {
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  const count = useCounter(stat, 1200, started);

  const Icon = typeof IconOrStr === 'string' ? (ICON_MAP[IconOrStr] || HiCode) : (IconOrStr || HiCode);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); observer.disconnect(); } }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className="glass-card p-6 rounded-2xl flex flex-col items-start text-left relative overflow-hidden group h-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5 }}
    >
      {/* Gradient corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-primary opacity-0 group-hover:opacity-10 rounded-bl-[3rem] transition-all duration-500" />

      <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl text-accent mb-4 group-hover:bg-gradient-primary group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_4px_15px_rgba(121,44,162,0.4)] transition-all duration-300">
        <Icon className="w-6 h-6" />
      </div>

      {stat > 0 && (
        <div className="text-3xl font-extrabold text-white mb-1 tabular-nums">
          {count}<span className="text-accent">{suffix}</span>
        </div>
      )}
      <h4 className="text-base font-bold text-white mb-1">{title}</h4>
      <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function About() {
  const [aboutData, setAboutData] = useState(null);
  const [educationList, setEducationList] = useState(null);

  useEffect(() => {
    fetchAbout().then((data) => {
      if (data) setAboutData(data);
    });
    fetchEducation().then((data) => {
      if (data && data.length > 0) setEducationList(data);
    });
  }, []);

  const defaultStats = [
    { icon: HiAcademicCap, title: 'B.Tech Graduate', desc: 'Information Technology, Kings Engineering College', stat: 7, suffix: '.9 CGPA' },
    { icon: FaTrophy, title: 'SIH Finalist', desc: 'Smart India Hackathon 2023, National Level', stat: 0, suffix: '' },
    { icon: HiUserGroup, title: 'Team Leader', desc: 'Led 6-member dev & hackathon teams', stat: 6, suffix: '+' },
    { icon: HiCode, title: 'Full Stack Dev', desc: 'React, Django, FastAPI, PHP Yii2, Flutter', stat: 4, suffix: ' Projects' },
  ];

  const stats = (aboutData?.stats && Array.isArray(aboutData.stats) && aboutData.stats.length > 0)
    ? aboutData.stats
    : defaultStats;

  const defaultEducation = [
    {
      institution: 'ZOZWEB SOFTWARES PRIVATE LIMITED (zozweb.com)',
      degree: 'Junior Software Developer',
      period: 'April 2026 – Present',
      grade: 'PHP & Yii2 Framework • Database Optimization • Client Coordination',
      icon: '💼'
    },
    {
      institution: 'Kings Engineering College, Chennai',
      degree: 'B.Tech Information Technology',
      period: '2021 – 2025',
      grade: 'CGPA: 7.8',
      icon: '🎓'
    },
    {
      institution: 'EKA Ratchagar Sabai Higher Secondary School',
      degree: 'Higher Secondary Certificate (HSC)',
      period: 'Completed 2021',
      grade: 'Percentage: 82.25%',
      icon: '🏫'
    },
  ];

  const education = educationList
    ? educationList.map((e) => ({
        institution: e.institution_name,
        degree: e.degree,
        period: e.period,
        grade: e.grade || (e.percentage ? `Percentage: ${e.percentage}` : ''),
        icon: e.icon || '🎓'
      }))
    : defaultEducation;

  const aboutTitle = aboutData?.about_title || 'Engineering solutions, leading with purpose.';
  const aboutP1 = aboutData?.about_description_p1 || 'I am Jose Saranish D, a passionate Information Technology graduate from Kings Engineering College, Chennai. I enjoy solving real-world problems through technology and developing scalable web applications.';
  const aboutP2 = aboutData?.about_description_p2 || 'Currently working as a Junior Software Developer at ZOZWEB SOFTWARES PRIVATE LIMITED (zozweb.com), developing and maintaining PHP/Yii2 web applications and optimizing databases. I also build cross-platform React, Django, FastAPI, Flutter, and Electron applications using AI-assisted development workflows.';

  const textVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };
  const wordVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="relative py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-accent bg-accent/10 border border-accent/20 mb-5"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            Get to know me
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            About Me
          </motion.h2>
          <motion.div
            className="w-24 h-[3px] bg-gradient-primary mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        {/* Introduction + Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          <motion.div
            className="lg:col-span-6 text-left"
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h3 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-tight" variants={wordVariant}>
              {aboutTitle.includes(',') ? (
                <>
                  {aboutTitle.split(',')[0]},{' '}
                  <span className="text-gradient">{aboutTitle.split(',').slice(1).join(',').trim()}</span>
                </>
              ) : (
                <span className="text-gradient">{aboutTitle}</span>
              )}
            </motion.h3>
            <motion.p className="text-text-secondary md:text-lg mb-5 leading-relaxed" variants={wordVariant}>
              {aboutP1}
            </motion.p>
            <motion.p className="text-text-secondary md:text-lg leading-relaxed" variants={wordVariant}>
              {aboutP2}
            </motion.p>

            {/* Availability badge */}
            <motion.div
              className="mt-8 inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-green-500/20 bg-green-500/5"
              variants={wordVariant}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-sm font-semibold text-green-400">Available for opportunities</span>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-5">
            {stats.map((s, i) => (
              <StatCard key={i} {...s} delay={i * 0.1} />
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white">Education Timeline</h3>
          </motion.div>

          <div className="relative">
            {/* Central timeline line */}
            <motion.div
              className="absolute left-[18px] md:left-[26px] top-0 w-[2px] bg-gradient-primary rounded-full"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />

            <div className="space-y-10 pl-12 md:pl-16">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  className="relative group"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.25 }}
                >
                  {/* Timeline node */}
                  <div className="absolute left-[-42px] md:left-[-54px] top-5 w-8 h-8 rounded-full bg-dark-bg border-2 border-accent flex items-center justify-center text-sm group-hover:border-highlight group-hover:scale-125 transition-all duration-300 z-10">
                    {item.icon}
                  </div>

                  <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group-hover:border-accent/30 transition-colors duration-300">
                    {/* Animated left bar */}
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-primary rounded-r-full"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.25 + 0.3 }}
                      style={{ transformOrigin: 'top' }}
                    />
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-3">
                      <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                        {item.institution}
                      </h4>
                      <span className="shrink-0 px-3 py-1 rounded-full text-xs font-bold text-highlight bg-highlight/10 border border-highlight/20">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-accent font-semibold mb-1 text-sm md:text-base">{item.degree}</p>
                    <p className="text-text-secondary text-sm font-semibold">{item.grade}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          className="mt-20 flex flex-col items-center gap-2 text-text-secondary/50"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <HiChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
