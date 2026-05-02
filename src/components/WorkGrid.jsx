import React from 'react';

const WorkGrid = () => {
  const works = [
    { 
      id: 1, 
      title: "Project 01", 
      link: "https://vimeo.com/76979871",
      thumb: "https://vumbnail.com/76979871.jpg"
    },
    { 
      id: 2, 
      title: "Project 02", 
      link: "https://vimeo.com/148751763",
      thumb: "https://vumbnail.com/148751763.jpg"
    },
    { 
      id: 3, 
      title: "Project 03", 
      link: "https://vimeo.com/137857207",
      thumb: "https://vumbnail.com/137857207.jpg"
    },
  ];

  return (
    <section className="px-6 md:px-12 py-[100px] max-w-[1225px] mx-auto border-t border-accent/20" id="featured-work">
      <h3 className="font-montserrat text-[19px] font-bold text-muted mb-10 tracking-[0.5px] border-l-2 border-accent pl-3 lowercase">
        featured work
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {works.map((work) => (
          <a 
            key={work.id} 
            href={work.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-bg2 border border-accent/20 rounded-[14px] overflow-hidden transition-all duration-200 group cursor-pointer hover:border-accent hover:-translate-y-0.5"
          >
            <div className="relative w-full aspect-video overflow-hidden bg-[#0d0d14]">
              <img 
                src={work.thumb} 
                alt={work.title} 
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover brightness-[0.7] transition-all duration-500 group-hover:scale-105 group-hover:brightness-[0.55]"
              />
              <div className="absolute inset-0 flex items-center justify-center z-[2]">
                <div className="w-[62px] h-[62px] rounded-full bg-accent flex items-center justify-center text-[22px] text-white shadow-[0_0_28px_rgba(123,92,245,0.8)] border-2 border-white/10 transition-transform duration-200 group-hover:scale-110">
                  ▶
                </div>
              </div>
            </div>
            <div className="p-[20px_22px] font-montserrat text-[13px] font-bold text-muted tracking-widest uppercase">
              {work.title}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default WorkGrid;
