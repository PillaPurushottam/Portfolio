import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-[120px] pb-20" id="work">
      {/* Subtle background glow */}
      <div className="absolute top-[25%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(123,92,245,0.06)_0%,transparent_70%)] pointer-events-none blur-[120px] animate-pulse"></div>
      
      <div className="w-full max-w-[1400px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-[1fr_450px_1fr] items-center gap-12 relative z-[2]">
        {/* Left Content */}
        <div className="hero-left flex flex-col items-center md:items-start order-2 md:order-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-[2.5px] h-7 bg-accent"></div>
            <h3 className="text-[18px] text-muted font-medium tracking-[0.5px]">Video Editor</h3>
          </div>
          <h2 className="silver-heading text-4xl md:text-[58px] font-bold leading-[1.05] text-center md:text-left">
            Video Editor &<br />Content Creator
          </h2>
        </div>

        {/* Center Content (Avatar & Name) */}
        <div className="relative flex flex-col justify-center items-center order-1 md:order-2 mb-20 md:mb-0">
          {/* Main Avatar Glow (Subtle) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-[radial-gradient(circle,rgba(123,92,245,0.12)_0%,transparent_75%)] blur-[60px] z-[1] pointer-events-none"></div>
          
          <img 
            src="/avatar.png" 
            alt="Purushottam" 
            loading="eager" 
            className="relative z-[10] w-[320px] md:w-[520px] h-auto block" 
          />

          <div className="absolute bottom-[-15%] md:bottom-[-25%] left-1/2 -translate-x-1/2 text-center w-full z-[5]">
            <span className="font-montserrat text-[11px] md:text-[15px] tracking-[10px] text-muted uppercase block mb-3 opacity-60">P O R T F O L I O</span>
            <h1 className="hero-name-main text-7xl md:text-[160px] font-black leading-none tracking-[-0.05em] uppercase">
              Purushottam
            </h1>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col items-center md:items-start order-3 md:pt-12">
          <p className="text-[17px] md:text-[19px] text-muted leading-relaxed max-w-[340px] text-center md:text-left">
            Hi, I'm a video editor and content creator passionate about crafting result-driven edits and giving your brand an engaging, cinematic story and look.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
