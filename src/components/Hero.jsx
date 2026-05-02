import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-[100px]" id="work">
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[750px] h-[750px] rounded-full bg-[radial-gradient(circle,rgba(123,92,245,0.12)_0%,transparent_70%)] pointer-events-none"></div>
      
      <div className="w-full max-w-[1225px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-10 relative z-[2] text-center md:text-left">
        <div className="hero-left">
          <h3 className="text-[19px] text-muted font-normal mb-2 tracking-[0.5px] border-l-2 border-accent pl-3 md:block hidden">Video Editor</h3>
          <h2 className="silver-heading text-3xl md:text-5xl font-bold leading-tight">Video Editor &<br />Content Creator</h2>
        </div>

        <div className="relative flex justify-center items-end pb-16">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[30%] w-[350px] md:w-[450px] h-[350px] md:h-[450px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(80,30,180,0.85)_0%,rgba(100,50,200,0.55)_30%,rgba(90,40,190,0.25)_55%,transparent_72%)] blur-[52px] z-[1] pointer-events-none"></div>
          
          <img src="/avatar.png" alt="Purushottam" loading="eager" decoding="async" className="relative z-[2] w-[280px] md:w-[390px] h-auto block" />

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center whitespace-nowrap z-[3]">
            <span className="font-montserrat text-[10px] md:text-[12px] tracking-[7px] text-accent2 uppercase block mb-1">Creative Professional</span>
            <h1 className="hero-name-main silver-heading text-4xl md:text-[72px] font-black leading-none tracking-tighter">PURUSHOTTAM</h1>
          </div>
        </div>

        <div className="md:text-right">
          <p className="text-[17px] text-muted leading-relaxed max-w-[300px] mx-auto md:ml-auto md:mr-0 pb-16">
            Crafting cinematic experiences through high-end video editing, 
            motion graphics, and storytelling that captivates audiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
