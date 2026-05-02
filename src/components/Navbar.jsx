import React from 'react';

const Navbar = ({ onOpenModal }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-4 md:px-12 py-5 flex justify-between items-center bg-[#0a0a0c]/80 backdrop-blur-xl border-b border-accent/20">
      <div className="flex gap-4">
        <a href="#featured-work" className="nav-btn">
          <span className="icon">▶</span>
          <span className="hidden sm:inline">See my work</span>
        </a>
      </div>
      <div className="flex gap-2 sm:gap-4">
        <a href="#services" className="nav-btn">
          <span className="icon">🛒</span>
          <span className="hidden sm:inline">My catalogs</span>
        </a>
        <button className="nav-btn cta" onClick={onOpenModal}>
          <span className="icon">✓</span>
          <span>Book a service</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
