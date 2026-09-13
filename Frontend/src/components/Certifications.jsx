import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineBadgeCheck } from 'react-icons/hi';
import { FiArrowUpRight } from 'react-icons/fi';
import { fetchCertifications, resolveMediaUrl } from '../services/api';

export default function Certifications() {
  const [certificationsData, setCertificationsData] = useState(null);

  useEffect(() => {
    fetchCertifications().then((data) => {
      if (data && data.length > 0) setCertificationsData(data);
    });
  }, []);

  const defaultCertifications = [
    {
      title: 'MySQL Bootcamp',
      provider: 'Udemy',
      providerColor: 'text-[#A435F0]',
      desc: 'Comprehensive study of relational databases — complex JOINs, stored procedures, indexing strategies, and query optimization patterns.',
      skills: ['SQL', 'Indexing', 'Stored Procs', 'Query Tuning'],
      certificate_url: '#',
    },
    {
      title: 'Project Management',
      provider: 'Great Learning',
      providerColor: 'text-[#47A248]',
      desc: 'Acquired core project planning fundamentals — scope definition, team communication protocols, sprint cycles, and resource allocation.',
      skills: ['Agile', 'Sprint Planning', 'Resource Mgmt', 'Communication'],
      certificate_url: '#',
    },
    {
      title: 'Web Design Course',
      provider: 'Udemy',
      providerColor: 'text-[#A435F0]',
      desc: 'Mastered modern responsive UI/UX — CSS grids, typography systems, color theory, and wireframing methodologies for digital interfaces.',
      skills: ['UI/UX', 'CSS Grids', 'Typography', 'Wireframing'],
      certificate_url: '#',
    },
  ];

  const rawCerts = certificationsData || defaultCertifications;
  const certifications = rawCerts.map((cert) => ({
    ...cert,
    providerColor: cert.provider_color || cert.providerColor || 'text-[#A435F0]',
    skills: Array.isArray(cert.skills) ? cert.skills : (typeof cert.skills === 'string' ? JSON.parse(cert.skills) : []),
    certUrl: cert.certificate_file ? resolveMediaUrl(cert.certificate_file) : (cert.certificate_url || '#')
  }));

  return (
    <section id="certifications" className="relative py-24 border-t border-white/5 bg-dark-bg/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-secondary bg-secondary/10 border border-secondary/20 mb-5"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Credentials
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Certifications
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
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              className="glass-card p-8 rounded-[2rem] text-left flex flex-col justify-between h-full group relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -6 }}
            >
              {/* Animated top bar */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-primary"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 + 0.3 }}
                style={{ transformOrigin: 'left' }}
              />

              <div>
                {/* Header row */}
                <div className="flex justify-between items-start mb-6">
                  <div className="relative">
                    <div className="p-3.5 bg-secondary/15 rounded-2xl text-accent border border-secondary/20 group-hover:bg-gradient-primary group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_4px_15px_rgba(121,44,162,0.4)] transition-all duration-300">
                      <HiOutlineBadgeCheck className="w-7 h-7" />
                    </div>
                  </div>
                  <span className={`text-xs font-extrabold uppercase tracking-wider ${cert.providerColor}`}>
                    {cert.provider}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">
                  {cert.desc}
                </p>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {cert.skills.map((s, si) => (
                    <span key={si} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-xs font-semibold text-text-secondary">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA button */}
              <motion.a
                href={cert.certUrl}
                target={cert.certUrl !== '#' ? '_blank' : '_self'}
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (!cert.certUrl || cert.certUrl === '#') e.preventDefault();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl text-sm font-bold text-text-primary border border-primary/20 bg-white/5 hover:bg-gradient-primary hover:border-transparent hover:text-white transition-all duration-300 group/btn cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Certificate
                <FiArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
              </motion.a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
