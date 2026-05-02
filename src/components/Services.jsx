import React from 'react';

const Services = () => {
  const services = [
    { id: 1, title: "Short Form Video Editing", icon: "📱" },
    { id: 2, title: "Commercials & Brand Ads", icon: "🎬" },
    { id: 3, title: "Social Media / Reels", icon: "⚡" },
    { id: 4, title: "YouTube Video Editing", icon: "📺" },
    { id: 5, title: "Motion Graphics & VFX", icon: "✨" },
    { id: 6, title: "Podcast Video Editing", icon: "🎙️" },
  ];

  return (
    <section className="px-6 md:px-12 py-[100px] max-w-[1225px] mx-auto border-t border-accent/20" id="services">
      <h3 className="font-montserrat text-[19px] font-bold text-muted mb-10 tracking-[0.5px] border-l-2 border-accent pl-3 lowercase">
        what_i_do
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[17px]">
        {services.map((service) => (
          <div key={service.id} className="bg-bg2 border border-accent/20 rounded-[17px] p-[22px] flex items-center gap-[17px] cursor-pointer transition-all duration-200 group hover:border-accent hover:bg-bg3 hover:-translate-y-0.5">
            <div className="w-[70px] h-[65px] rounded-[10px] bg-bg shrink-0 flex items-center justify-center text-[27px]">
              {service.icon}
            </div>
            <div className="font-montserrat text-[13px] font-bold text-white tracking-[0.3px] leading-[1.4] flex-1 uppercase">
              {service.title}
            </div>
            <div className="w-[37px] h-[37px] rounded-full bg-accent flex items-center justify-center shrink-0 text-[16px] text-white transition-colors duration-200 group-hover:bg-accent2">
              →
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
