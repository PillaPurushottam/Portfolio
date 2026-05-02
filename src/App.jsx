import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Tagline from './components/Tagline';
import WorkGrid from './components/WorkGrid';
import Services from './components/Services';
import Contact from './components/Contact';
import BookingModal from './components/BookingModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenModal={openModal} />
      
      <main>
        <Hero />
        <Ticker />
        <Tagline />
        <WorkGrid />
        <Services />
        <Contact />
      </main>

      <BookingModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

export default App;
