import React from 'react';

const Ticker = () => {
  const items = [
    "Short Form Editing",
    "Motion Graphics",
    "Color Grading",
    "Sound Design",
    "Social Media Content",
    "YouTube Edits",
    "Commercial Projects",
    "Cinematic Storytelling"
  ];

  return (
    <div className="w-full overflow-hidden border-y border-accent/20 bg-bg2 py-4 relative z-[5]">
      <div className="ticker-track flex items-center whitespace-nowrap w-max animate-scroll-left hover:[animation-play-state:paused]">
        {[...items, ...items].map((item, index) => (
          <React.Fragment key={index}>
            <span className="font-montserrat text-[13px] font-bold tracking-[3px] uppercase text-muted px-[30px] flex items-center">
              {item}
            </span>
            <span className="inline-flex items-center justify-center text-accent text-sm">✦</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default React.memo(Ticker);
