import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaHeart, FaWhatsapp } from 'react-icons/fa';
import { HiMail, HiArrowUp } from 'react-icons/hi';
import { SiGmail } from 'react-icons/si';
import { fetchSocialLinks, fetchContactInfo, fetchWebsiteSettings } from '../services/api';

const SOCIAL_ICON_MAP = {
  FaLinkedin,
  FaGithub,
  HiMail,
  FaWhatsapp,
  SiGmail,
};

export default function Footer() {
  const [socialsData, setSocialsData] = useState(null);
  const [contactData, setContactData] = useState(null);
  const [settingsData, setSettingsData] = useState(null);

  useEffect(() => {
    fetchSocialLinks().then((data) => {
      if (data && data.length > 0) setSocialsData(data);
    });
    fetchContactInfo().then((data) => {
      if (data) setContactData(data);
    });
    fetchWebsiteSettings().then((data) => {
      if (data) setSettingsData(data);
    });
  }, []);

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const defaultSocials = [
    { icon_name: 'FaLinkedin', href: 'https://linkedin.com/in/jose-saranish-b-8490a238', label: 'LinkedIn', color: 'hover:text-[#0A66C2]' },
    { icon_name: 'FaGithub', href: 'https://github.com', label: 'GitHub', color: 'hover:text-white' },
    { icon_name: 'HiMail', href: 'mailto:josesaranish@gmail.com', label: 'Email', color: 'hover:text-accent' },
  ];

  const rawSocials = socialsData || defaultSocials;
  const socialLinks = rawSocials.map((s) => ({
    icon: SOCIAL_ICON_MAP[s.icon_name] || FaLinkedin,
    href: s.url || s.href || '#',
    label: s.platform || s.label || 'Social Link',
    color: s.color_class || s.color || 'hover:text-accent'
  }));

  const footerText = settingsData?.footer_text || 'Building Digital Experiences Through Code. Passionate about creating scalable, user-friendly web applications.';
  const copyrightText = settingsData?.copyright_text || 'Jose Saranish. All Rights Reserved.';
  const craftLocation = settingsData?.craft_location || 'Crafted with love in Chennai, India';
  const emailVal = contactData?.email || 'josesaranish@gmail.com';
  const phoneVal = contactData?.phone || '+91 8438800150';
  const locationVal = contactData?.location || 'Chennai, Tamil Nadu, India';

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#0A0A14]">
      {/* Top gradient line */}
      <div className="w-full h-[2px] bg-gradient-primary opacity-60" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand column */}
          <motion.div className="md:col-span-5" variants={itemVariants}>
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="text-3xl font-extrabold tracking-wider text-white hover:opacity-90 transition-opacity inline-flex items-center gap-0.5 cursor-pointer mb-4"
            >
              Jose Saranish<span className="text-highlight font-black text-4xl leading-none">.</span>
            </a>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs mb-6">
              {footerText}
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={i}
                    href={s.href}
                    target={s.label !== 'Email' ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`p-3 bg-white/5 rounded-xl border border-white/5 text-text-secondary transition-all duration-300 hover:bg-white/10 hover:border-white/10 hover:scale-110 cursor-pointer ${s.color}`}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div className="md:col-span-3" variants={itemVariants}>
            <h3 className="text-sm font-extrabold uppercase tracking-widest text-white/60 mb-5">Navigation</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-text-secondary hover:text-white text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-3" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact summary */}
          <motion.div className="md:col-span-4" variants={itemVariants}>
            <h3 className="text-sm font-extrabold uppercase tracking-widest text-white/60 mb-5">Contact</h3>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li><span className="text-white/40 text-xs">📧</span> {emailVal}</li>
              <li><span className="text-white/40 text-xs">📞</span> {phoneVal}</li>
              <li><span className="text-white/40 text-xs">📍</span> {locationVal}</li>
            </ul>

            {/* Scroll to top */}
            <motion.button
              onClick={scrollToTop}
              className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-secondary hover:text-white transition-colors cursor-pointer group focus:outline-none"
              whileHover={{ y: -2 }}
            >
              Back to top
              <span className="p-1.5 rounded-lg bg-white/5 group-hover:bg-gradient-primary group-hover:text-white transition-all duration-300">
                <HiArrowUp className="w-3.5 h-3.5" />
              </span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-text-secondary/50 text-xs">
            &copy; {new Date().getFullYear()} {copyrightText}
          </p>
          <p className="text-text-secondary/40 text-xs flex items-center gap-1.5">
            {craftLocation.includes('love') ? (
              <>
                {craftLocation.split('love')[0]}
                <FaHeart className="text-highlight w-3 h-3 animate-pulse" />
                {craftLocation.split('love')[1]}
              </>
            ) : (
              craftLocation
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
