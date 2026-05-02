import React from 'react';

const Tagline = () => {
  const logos = ["Adobe Premiere", "After Effects", "DaVinci Resolve", "Final Cut Pro", "Photoshop"];

  return (
    <section className="px-6 md:px-12 py-[60px] md:py-[100px] max-w-[1225px] mx-auto border-t border-accent/20">
      <h2 className="silver-heading text-[26px] md:text-[45px] font-extrabold leading-tight mb-[22px] max-w-[800px]">
        Helping creators and brands tell their stories through high-end cinematic visuals.
      </h2>
      <p className="text-[17px] text-muted max-w-[800px] leading-[1.9] font-opensans">
        From short-form social content to full-scale productions, I specialize in 
        bringing a unique visual flair to every project I touch.
      </p>
      <div className="flex flex-wrap gap-5 md:gap-10 mt-[60px] py-[30px] border-y border-accent/20 opacity-30 items-center">
        {logos.map((logo, index) => (
          <span key={index} className="font-montserrat text-[16px] font-bold text-muted tracking-widest uppercase">
            {logo}
          </span>
        ))}
      </div>
    </section>
  );
};

export default React.memo(Tagline);
