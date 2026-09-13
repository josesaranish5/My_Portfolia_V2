import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiSparkles, HiShieldCheck } from 'react-icons/hi';
import { FaTrophy } from 'react-icons/fa';
import { fetchAchievements } from '../services/api';

const ACHIEVEMENT_ICON_MAP = {
  FaTrophy,
  HiSparkles,
  HiShieldCheck,
};

const cardGradients = [
  'from-[#443199]/30 via-[#792CA2]/20 to-transparent',
  'from-[#792CA2]/30 via-[#C13383]/20 to-transparent',
  'from-[#C13383]/30 via-[#E05454]/20 to-transparent',
];

export default function Achievements() {
  const [achievementsData, setAchievementsData] = useState(null);

  useEffect(() => {
    fetchAchievements().then((data) => {
      if (data && data.length > 0) setAchievementsData(data);
    });
  }, []);

  const defaultAchievements = [
    {
      icon: FaTrophy,
      icon_name: 'FaTrophy',
      number: '01',
      title: 'Smart India Hackathon 2023',
      subtitle: 'Finalist & Team Leader',
      project: 'Threat Zone of an Explosion in Oil & Gas Handling Industries',
      desc: 'Led a multidisciplinary engineering team to build an interactive blast-zone tool calculating hazard thresholds for gas release and explosion impacts at a national level.',
      tags: ['National Level', 'Team Lead', 'Problem Solving'],
    },
    {
      icon: HiSparkles,
      icon_name: 'HiSparkles',
      number: '02',
      title: 'SIH IDE Bootcamp',
      subtitle: 'Team of Best Performance',
      project: 'Awarded by Ministry of Education',
      desc: 'Recognized for outstanding excellence in product ideation, pitch delivery, and business model innovation during the Smart India Hackathon intensive bootcamp.',
      tags: ['Ministry of Education', 'Ideation', 'Best Team'],
    },
    {
      icon: HiShieldCheck,
      icon_name: 'HiShieldCheck',
      number: '03',
      title: 'Leadership & Delivery',
      subtitle: 'Team Management',
      project: 'Agile & Collaborative Outcomes',
      desc: 'Orchestrated project timelines, delegated functional tasks, and drove collaborative outcomes for multiple successful engineering and web development initiatives.',
      tags: ['Agile', 'Team Delegation', 'Milestone-Driven'],
    },
  ];

  const rawAchievements = achievementsData || defaultAchievements;
  const achievements = rawAchievements.map((ach, idx) => {
    const iconKey = ach.icon_name || (idx === 0 ? 'FaTrophy' : idx === 1 ? 'HiSparkles' : 'HiShieldCheck');
    return {
      ...ach,
      icon: ACHIEVEMENT_ICON_MAP[iconKey] || FaTrophy,
      tags: Array.isArray(ach.tags) ? ach.tags : (typeof ach.tags === 'string' ? JSON.parse(ach.tags) : [])
    };
  });

  return (
    <section id="achievements" className="relative py-24 border-t border-white/5 bg-dark-bg/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-highlight bg-highlight/10 border border-highlight/20 mb-5"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Recognition
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Achievements
          </motion.h2>
          <motion.div
            className="w-24 h-[3px] bg-gradient-primary mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((ach, idx) => {
            const Icon = ach.icon;
            return (
              <motion.div
                key={idx}
                className="relative group rounded-[2rem] overflow-hidden cursor-default"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                {/* Card glass base */}
                <div className="glass-card p-8 h-full rounded-[2rem] flex flex-col relative overflow-hidden">
                  {/* Background gradient on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${cardGradients[idx]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  {/* Animated border glow */}
                  <motion.div
                    className="absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: 'linear-gradient(135deg,rgba(68,49,153,0.4),rgba(193,51,131,0.4)) border-box', border: '1px solid transparent', WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'destination-out' }}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Number + Icon row */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-5xl font-black text-white/5 group-hover:text-white/10 transition-colors duration-300 leading-none font-mono">
                        {ach.number}
                      </span>
                      <div className="relative w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center text-white shadow-[0_4px_15px_rgba(121,44,162,0.4)] group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-7 h-7" />
                        <div className="absolute inset-0 rounded-2xl bg-gradient-primary blur-[8px] opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-accent transition-colors duration-300">
                      {ach.title}
                    </h3>
                    <p className="text-highlight text-xs font-bold mb-4 uppercase tracking-widest">
                      {ach.subtitle}
                    </p>

                    {/* Project badge */}
                    <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-xs text-text-primary font-mono mb-4 group-hover:border-accent/20 transition-colors duration-300">
                      <span className="text-accent font-bold">↗ </span>
                      {ach.project}
                    </div>

                    <p className="text-text-secondary text-sm leading-relaxed flex-grow mb-6">
                      {ach.desc}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {ach.tags.map((tag, t) => (
                        <span key={t} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-xs font-semibold text-text-secondary group-hover:border-accent/20 group-hover:text-white/70 transition-all duration-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
