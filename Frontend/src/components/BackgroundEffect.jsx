import React, { useEffect, useState } from 'react';

export default function BackgroundEffect() {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(pointer: coarse)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-dark-bg pointer-events-none">
      {/* Mouse Spotlight Glow */}
      {!isMobile && (
        <div 
          className="absolute w-[500px] h-[500px] rounded-full opacity-25 blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            background: 'radial-gradient(circle, rgba(193, 51, 131, 0.3) 0%, rgba(121, 44, 162, 0.15) 50%, transparent 100%)'
          }}
        />
      )}

      {/* Dynamic Ambient Gradient Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/20 blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-secondary/15 blur-[150px] animate-pulse-slower"></div>
      <div className="absolute top-[30%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-accent/10 blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-[20%] left-[10%] w-[40vw] h-[40vw] rounded-full bg-highlight/10 blur-[130px] animate-pulse-slower"></div>

      {/* Modern SaaS Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-80"></div>
    </div>
  );
}
