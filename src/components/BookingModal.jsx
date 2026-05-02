import React, { useState } from 'react';

const BookingModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    details: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const { name, email, service, details } = formData;
    const recipient = "purushottampilla19@gmail.com";
    const subject = encodeURIComponent(`Project Inquiry: ${service} from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Service: ${service}\n\n` +
      `Project Details:\n${details}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 bg-black/75 backdrop-blur-sm z-[500] flex items-center justify-center transition-all duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
      onClick={onClose}
    >
      <div 
        className={`bg-bg2 border border-accent/20 rounded-[20px] p-6 md:p-[50px] w-full max-w-[575px] relative shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(123,92,245,0.15)] mx-4 transition-transform duration-300 ${isOpen ? 'translate-y-0' : 'translate-y-5'}`} 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          className="absolute top-5 right-[22px] bg-bg3 border border-accent/20 color-muted w-[37px] h-[37px] rounded-full flex items-center justify-center cursor-pointer text-lg transition-all duration-200 hover:border-accent hover:text-white" 
          onClick={onClose}
        >
          ✕
        </button>
        <h4 className="silver-heading text-[27px] font-extrabold mb-2">Book a Service</h4>
        <p className="text-base text-muted mb-[35px] font-opensans">Tell me about your project — I'll get back to you shortly.</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="text-left">
            <label className="block font-montserrat text-[13px] font-bold tracking-widest uppercase text-muted mb-2">Your Name</label>
            <input 
              name="name"
              type="text" 
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. John Smith" 
              className="w-full bg-bg3 border border-accent/20 rounded-xl p-[13px_17px] text-white font-opensans text-base outline-none transition-colors duration-200 focus:border-accent" 
            />
          </div>
          <div className="text-left">
            <label className="block font-montserrat text-[13px] font-bold tracking-widest uppercase text-muted mb-2">Email Address</label>
            <input 
              name="email"
              type="email" 
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@email.com" 
              className="w-full bg-bg3 border border-accent/20 rounded-xl p-[13px_17px] text-white font-opensans text-base outline-none transition-colors duration-200 focus:border-accent" 
            />
          </div>
          <div className="text-left">
            <label className="block font-montserrat text-[13px] font-bold tracking-widest uppercase text-muted mb-2">Service Needed</label>
            <select 
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              className="w-full bg-bg3 border border-accent/20 rounded-xl p-[13px_17px] text-white font-opensans text-base outline-none transition-colors duration-200 focus:border-accent"
            >
              <option value="">Select a service...</option>
              <option>Short Form Video Editing</option>
              <option>Social Media Content / Reels</option>
              <option>YouTube Video Editing</option>
              <option>Motion Graphics & VFX</option>
              <option>Podcast Video Editing</option>
              <option>AI-Powered Edits & More</option>
            </select>
          </div>
          <div className="text-left">
            <label className="block font-montserrat text-[13px] font-bold tracking-widest uppercase text-muted mb-2">Project Details</label>
            <textarea 
              name="details"
              rows="4" 
              required
              value={formData.details}
              onChange={handleChange}
              placeholder="Briefly describe your project, deadlines, references..." 
              className="w-full bg-bg3 border border-accent/20 rounded-xl p-[13px_17px] text-white font-opensans text-base outline-none transition-colors duration-200 focus:border-accent resize-none"
            ></textarea>
          </div>
          <button type="submit" className="w-full py-4 bg-accent border-none rounded-xl text-white font-montserrat text-[17px] font-bold tracking-widest cursor-pointer mt-2.5 transition-all duration-200 hover:bg-accent2 hover:-translate-y-px">
            Send Message →
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
