import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundEffect from './components/BackgroundEffect';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import HireModal from './components/HireModal';

function App() {
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen text-white overflow-hidden bg-dark-bg selection:bg-accent/30 selection:text-white">
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Dynamic Ambient Background */}
      <BackgroundEffect />

      {/* Navigation */}
      <Navbar onOpenHireModal={() => setIsHireModalOpen(true)} />

      {/* Main Sections Wrapper */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Achievements />
        <Certifications />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Helpers */}
      <BackToTop />

      {/* Hire Me Popup Modal */}
      <HireModal isOpen={isHireModalOpen} onClose={() => setIsHireModalOpen(false)} />
    </div>
  );
}

export default App;
