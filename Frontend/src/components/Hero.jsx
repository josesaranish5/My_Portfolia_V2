import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import {
  SiHtml5, SiJavascript, SiNodedotjs,
  SiMongodb, SiPython, SiAngular
} from 'react-icons/si';
import { FaJava, FaCss3Alt } from 'react-icons/fa';
import { HiChevronDown } from 'react-icons/hi';
import { fetchProfile, resolveMediaUrl } from '../services/api';

// 3D Tilt card hook
function useTilt(ref) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [12, -12]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-12, 12]), { stiffness: 200, damping: 30 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return { rotateX, rotateY, handleMouseMove, handleMouseLeave };
}

export default function Hero() {
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    fetchProfile().then((data) => {
      if (data) setProfileData(data);
    });
  }, []);

  const titles = (profileData?.titles_list && profileData.titles_list.length > 0)
    ? profileData.titles_list
    : ['Full Stack Developer', 'IT Graduate', 'Problem Solver'];

  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const cardRef = useRef(null);
  const { rotateX, rotateY, handleMouseMove, handleMouseLeave } = useTilt(cardRef);

  const fullName = profileData?.full_name || 'Jose Saranish D';
  const firstName = fullName.split(' ')[0] || 'Jose';
  const remainingName = fullName.split(' ').slice(1).join(' ') || 'Saranish D';
  const heroDescription = profileData?.hero_description || 'Passionate Full Stack Developer with experience in web development, team leadership, and building impactful software solutions. Smart India Hackathon Finalist and Team Leader.';
  const resumeUrl = profileData?.resume_file ? resolveMediaUrl(profileData.resume_file) : (profileData?.resume_download_url || '/resume.pdf');
  const primaryCta = profileData?.primary_cta_text || '📄 Download Resume';
  const secondaryCta = profileData?.secondary_cta_text || 'Contact Me →';
  const stackTags = (profileData?.stack_tags && profileData.stack_tags.length > 0)
    ? profileData.stack_tags
    : ['React', 'Node.js', 'MongoDB', 'Python', 'Java', 'PHP Yii 2'];
  const profileImageSrc = profileData?.profile_image ? resolveMediaUrl(profileData.profile_image) : (profileData?.profile_image_url || '/profile.png');
  const jobTitle = profileData?.title || 'Full Stack Developer';

  useEffect(() => {
    const i = loopNum % titles.length;
    const fullText = titles[i];
    let timer;

    if (!isDeleting) {
      setText(fullText.substring(0, text.length + 1));
      if (text === fullText) { timer = setTimeout(() => setIsDeleting(true), 2000); return; }
    } else {
      setText(fullText.substring(0, text.length - 1));
      if (text === '') { setIsDeleting(false); setLoopNum(loopNum + 1); setTypingSpeed(150); return; }
    }
    setTypingSpeed(isDeleting ? 40 : 80);
    timer = setTimeout(() => {}, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  useEffect(() => {
    const i = loopNum % titles.length;
    const fullText = titles[i];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(fullText.substring(0, text.length + 1));
        if (text === fullText) setTimeout(() => setIsDeleting(true), 2000);
      } else {
        setText(fullText.substring(0, text.length - 1));
        if (text === '') { setIsDeleting(false); setLoopNum(l => l + 1); }
      }
    }, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.querySelector('#contact');
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    const el = document.querySelector('#about');
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
  };

  const floatingIcons = [
    { Icon: SiHtml5, color: '#E34F26', pos: 'top-8 left-[10%]', delay: 0 },
    { Icon: FaCss3Alt, color: '#1572B6', pos: 'top-20 right-[8%]', delay: 1 },
    { Icon: SiJavascript, color: '#F7DF1E', pos: 'top-[42%] left-[-2%]', delay: 2 },
    { Icon: SiNodedotjs, color: '#339933', pos: 'top-[48%] right-[-2%]', delay: 1.5 },
    { Icon: SiMongodb, color: '#47A248', pos: 'bottom-24 left-[12%]', delay: 3 },
    { Icon: SiPython, color: '#3776AB', pos: 'bottom-20 right-[10%]', delay: 2.5 },
    { Icon: FaJava, color: '#007396', pos: 'bottom-4 left-[42%]', delay: 0.5 },
    { Icon: SiAngular, color: '#DD0031', pos: 'top-0 left-[48%]', delay: 3.5 },
  ];

  const textContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };
  const textItem = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">

        {/* ─── Left content ─── */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start text-left z-10"
          variants={textContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={textItem}
            className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-accent bg-accent/10 border border-accent/20 mb-6"
          >
            👋 Welcome to my portfolio
          </motion.span>

          <motion.p variants={textItem} className="text-xl md:text-2xl font-medium text-text-secondary mb-1">
            Hello, I'm
          </motion.p>

          <motion.h1
            variants={textItem}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-5 leading-[1.05]"
          >
            {firstName}{' '}
            <span className="text-gradient">{remainingName}</span>
          </motion.h1>

          {/* Typing line */}
          <motion.div variants={textItem} className="flex items-center h-12 mb-6">
            <span className="text-2xl md:text-3xl font-bold text-text-secondary">a&nbsp;</span>
            <span className="text-2xl md:text-3xl font-bold text-gradient">{text}</span>
            <motion.span
              className="text-2xl md:text-3xl font-light text-accent ml-0.5"
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, repeatType: 'reverse' }}
            >|</motion.span>
          </motion.div>

          <motion.p
            variants={textItem}
            className="text-text-secondary md:text-lg max-w-xl mb-10 leading-relaxed"
          >
            {heroDescription}
          </motion.p>

          <motion.div variants={textItem} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <motion.a
              href={resumeUrl}
              download={`${fullName.replace(/\s+/g, '_')}_Resume.pdf`}
              className="px-8 py-4 rounded-full text-center text-white font-bold bg-gradient-primary shadow-[0_4px_20px_rgba(121,44,162,0.5)] cursor-pointer relative overflow-hidden group"
              whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(193,51,131,0.5)' }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg,#E05454,#C13383,#792CA2,#443199)' }} />
              <span className="relative z-10">{primaryCta}</span>
            </motion.a>

            <motion.a
              href="#contact"
              onClick={scrollToContact}
              className="px-8 py-4 rounded-full text-center text-white font-bold border border-primary/40 glass-card hover:border-accent/60 cursor-pointer"
              whileHover={{ scale: 1.04, borderColor: 'rgba(193,51,131,0.6)' }}
              whileTap={{ scale: 0.97 }}
            >
              {secondaryCta}
            </motion.a>
          </motion.div>

          {/* Tech stack row */}
          <motion.div variants={textItem} className="mt-10 flex items-center gap-3 flex-wrap">
            <span className="text-xs text-text-secondary/50 font-semibold uppercase tracking-widest">Stack:</span>
            {stackTags.map((t, i) => (
              <span key={i} className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-xs font-mono text-text-secondary">
                {t}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* ─── Right – 3D Profile Image ─── */}
        <motion.div
          className="lg:col-span-5 flex justify-center items-center relative h-[460px] md:h-[520px] w-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Ambient blobs */}
          <div className="absolute w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full bg-gradient-primary blur-[60px] opacity-30 animate-pulse-slow" />
          <div className="absolute w-[200px] h-[200px] rounded-full bg-secondary/40 blur-[80px] opacity-20 animate-pulse-slower translate-x-16 -translate-y-8" />

          {/* 3D tilt card */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
            className="relative w-[280px] h-[280px] md:w-[350px] md:h-[350px] rounded-[2rem] cursor-pointer"
          >
            {/* Glow ring */}
            <div className="absolute inset-[-3px] rounded-[2.25rem] bg-gradient-primary opacity-70 blur-sm" />
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden glass-card p-2 border border-white/10">
              <img
                src={profileImageSrc}
                alt={fullName}
                className="w-full h-full object-cover rounded-[1.5rem]"
              />
              {/* Overlay shimmer */}
              <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-t from-dark-bg/40 via-transparent to-transparent" />
            </div>

            {/* Floating name badge */}
            <motion.div
              className="absolute -bottom-5 -right-5 glass-card px-4 py-2.5 rounded-2xl border border-accent/20 shadow-xl"
              style={{ translateZ: 30 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              <p className="text-xs font-bold text-white">{fullName}</p>
              <p className="text-[10px] text-accent font-semibold">{jobTitle}</p>
            </motion.div>
          </motion.div>

          {/* Floating Tech Icons */}
          {floatingIcons.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={idx}
                className={`absolute ${item.pos} glass-card p-3 rounded-2xl border border-white/5 shadow-xl`}
                animate={{ y: [0, idx % 2 === 0 ? -12 : -18, 0], rotate: [0, idx % 3 === 0 ? 5 : -5, 0] }}
                transition={{ repeat: Infinity, duration: 4 + item.delay * 0.4, delay: item.delay, ease: 'easeInOut' }}
                whileHover={{ scale: 1.2, borderColor: 'rgba(193,51,131,0.5)' }}
              >
                <Icon className="text-3xl md:text-4xl" style={{ color: item.color }} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary/40 hover:text-text-secondary transition-colors cursor-pointer focus:outline-none group"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
          className="p-2 rounded-full border border-white/10 group-hover:border-accent/30 group-hover:bg-accent/10 transition-all duration-300"
        >
          <HiChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}
