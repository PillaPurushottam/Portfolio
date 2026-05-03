import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-[100px] pb-10" id="work">
      {/* Subtle background glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(123,92,245,0.06)_0%,transparent_70%)] pointer-events-none blur-[120px]"></div>
      
      <div className="w-full max-w-[1100px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-10 relative z-[2]">
        
        {/* Left Content */}
        <div className="hero-left flex flex-col items-center md:items-start order-2 md:order-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-[2px] h-6 bg-accent"></div>
            <h3 className="text-[15px] text-muted font-normal tracking-[0.5px]">Video Editor</h3>
          </div>
          <h2 className="silver-heading text-2xl md:text-[32px] font-bold leading-tight text-center md:text-left">
            Video Editor &<br />Content Creator
          </h2>
        </div>

        {/* Center Content (Avatar & Name Overlay) */}
        <div className="hero-avatar relative flex flex-col justify-center items-center order-1 md:order-2">
          {/* Main Avatar Glow (Subtle) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[450px] h-[350px] md:h-[450px] rounded-full bg-[radial-gradient(circle,rgba(123,92,245,0.12)_0%,transparent_75%)] blur-[50px] z-[1] pointer-events-none"></div>
          
          <img 
            src="/avatar.png" 
            alt="Purushottam" 
            loading="eager" 
            className="relative z-[10] w-[280px] md:w-[380px] h-auto block" 
          />

          {/* Name Block - Nested as per your HTML */}
          <div className="absolute bottom-[-10px] md:bottom-[-20px] left-1/2 -translate-x-1/2 text-center w-full z-[15] whitespace-nowrap">
            <span className="font-montserrat text-[10px] md:text-[12px] tracking-[8px] text-accent2 uppercase block mb-1">P O R T F O L I O</span>
            <h1 className="hero-name-main text-5xl md:text-[100px] font-black leading-none tracking-[-0.03em]">
              Purushottam
            </h1>
          </div>
        </div>

        {/* Right Content */}
        <div className="hero-right flex flex-col items-center md:items-start order-3 md:pt-20">
          <p className="text-[14px] md:text-[16px] text-muted leading-relaxed max-w-[280px] text-center md:text-right md:ml-auto">
            Hi, I'm a video editor and content creator passionate about crafting result-driven edits and giving your brand an engaging, cinematic story and look.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
