import React, { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { motion, AnimatePresence, useScroll } from 'framer-motion';

export default function Navbar({ onOpenHireModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Active section detection
      const sections = navLinks.map(l => document.getElementById(l.id)).filter(Boolean);
      const scrollPos = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - offset, behavior: 'smooth' });
    }
  };

  const handleHireClick = (e) => {
    e.preventDefault();
    setIsOpen(false);
    if (onOpenHireModal) onOpenHireModal();
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } }
  };
  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };
  const drawerItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.06, duration: 0.3 } }),
    exit: { opacity: 0, x: -20 }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-primary z-[60] origin-[0%]"
        style={{ scaleX: scrollYProgress }}
      />

      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'glass-navbar py-3 shadow-[0_4px_30px_rgba(0,0,0,0.3)]' : 'bg-transparent py-5'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-2xl font-extrabold tracking-wider text-white cursor-pointer flex items-center gap-0.5 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="group-hover:text-gradient transition-all duration-300">Jose Saranish</span>
            <span className="text-highlight font-black text-3xl leading-none">.</span>
          </motion.a>

          {/* Desktop Nav */}
          <motion.div
            className="hidden md:flex items-center gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative font-medium cursor-pointer group py-1"
                variants={linkVariants}
              >
                <span className={`transition-colors duration-200 ${activeSection === link.id ? 'text-white' : 'text-text-secondary group-hover:text-white'}`}>
                  {link.name}
                </span>
                {/* Animated underline */}
                <motion.span
                  className="absolute bottom-[-2px] left-0 h-[2px] bg-gradient-primary rounded-full"
                  initial={false}
                  animate={{ width: activeSection === link.id ? '100%' : '0%' }}
                  transition={{ duration: 0.3 }}
                />
                <span className="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-gradient-primary rounded-full transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}

            <motion.button
              type="button"
              onClick={handleHireClick}
              className="relative px-6 py-2.5 rounded-full text-white font-semibold text-sm cursor-pointer overflow-hidden group border-0 focus:outline-none"
              variants={linkVariants}
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(193,51,131,0.5)' }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="absolute inset-0 bg-gradient-primary" />
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg,#E05454,#C13383,#792CA2,#443199)' }} />
              <span className="relative z-10">Hire Me</span>
            </motion.button>
          </motion.div>

          {/* Mobile Hamburger */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="md:hidden text-white p-2 rounded-xl hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isOpen
                ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <HiX className="w-7 h-7" />
                  </motion.div>
                : <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <HiMenu className="w-7 h-7" />
                  </motion.div>
              }
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="md:hidden glass-navbar absolute top-full left-0 right-0 border-b border-primary/20 shadow-2xl overflow-hidden"
            >
              <div className="flex flex-col px-6 py-8 gap-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    custom={i}
                    variants={drawerItemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className={`font-medium text-lg py-3 border-b border-white/5 cursor-pointer flex items-center gap-3 group ${
                      activeSection === link.id ? 'text-white' : 'text-text-secondary'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${activeSection === link.id ? 'bg-accent' : 'bg-white/20 group-hover:bg-accent'}`} />
                    {link.name}
                  </motion.a>
                ))}
                <motion.button
                  type="button"
                  onClick={handleHireClick}
                  custom={navLinks.length}
                  variants={drawerItemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="mt-4 w-full text-center px-6 py-3.5 rounded-2xl text-white font-semibold bg-gradient-primary shadow-[0_4px_15px_rgba(121,44,162,0.4)] hover:opacity-95 transition-all cursor-pointer border-0 focus:outline-none"
                >
                  Hire Me
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
