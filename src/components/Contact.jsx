import React from 'react';

const Contact = () => {
  const socials = [
    { 
      name: "Gmail", 
      icon: (
        <svg width="24" height="24" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path fill="#EA4335" d="M6 12l18 11L42 12v-2a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v2z"/>
          <path fill="#34A853" d="M42 12L24 23 6 12v24a2 2 0 0 0 2 2h32a2 2 0 0 0 2-2V12z"/>
          <path fill="#4285F4" d="M6 36V12l18 11z"/>
          <path fill="#FBBC05" d="M42 12v24L24 23z"/>
          <path fill="#EA4335" d="M6 12l18 11 18-11"/>
        </svg>
      ), 
      link: "mailto:purushottampilla19@gmail.com" 
    },
    { 
      name: "WhatsApp", 
      icon: (
        <svg width="24" height="24" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="20" fill="#25D366"/>
          <path fill="#fff" d="M33.6 28.4c-.5-.2-2.8-1.4-3.2-1.5-.4-.2-.7-.2-1 .2-.3.4-1.2 1.5-1.4 1.8-.3.3-.5.3-.9.1-.5-.2-2-.7-3.8-2.3-1.4-1.2-2.3-2.7-2.6-3.2-.3-.5 0-.7.2-.9.2-.2.5-.5.7-.8.2-.3.3-.5.4-.8.1-.3 0-.6-.1-.8-.1-.2-1-2.4-1.4-3.3-.4-.9-.7-.7-1-.7h-.9c-.3 0-.8.1-1.2.6-.4.4-1.6 1.6-1.6 3.8s1.7 4.4 1.9 4.7c.2.3 3.3 5.1 8 7.1 1.1.5 2 .8 2.7 1 1.1.3 2.2.3 3 .2.9-.1 2.8-1.1 3.2-2.2.4-1.1.4-2-.1-2.2z"/>
        </svg>
      ), 
      link: "https://wa.me/" 
    },
    { name: "Instagram", icon: "📸", link: "https://instagram.com/purushottam" },
    { name: "LinkedIn", icon: "💼", link: "https://linkedin.com/in/purushottam-vfx" },
  ];

  return (
    <section className="px-6 md:px-12 pt-[75px] pb-[100px] max-w-[1225px] mx-auto text-center border-t border-accent/20">
      <h3 className="silver-heading text-[32px] font-bold mb-[27px]">Let's create something together.</h3>
      <div className="inline-flex gap-3 flex-wrap justify-center bg-bg2 p-[17px_27px] rounded-[60px] border border-accent/20">
        {socials.map((social, index) => (
          <a key={index} href={social.link} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1.5 px-[34px] py-3 rounded-[40px] border border-transparent bg-transparent text-muted cursor-pointer transition-all duration-200 hover:border-accent hover:bg-accent/18 hover:text-accent2 group">
            <div className="w-[50px] h-[50px] rounded-full bg-bg3 flex items-center justify-center transition-colors duration-200 group-hover:bg-accent/15 text-xl">
              {social.icon}
            </div>
            <span className="text-[13px] font-semibold font-opensans tracking-[0.3px]">{social.name}</span>
          </a>
        ))}
      </div>
      <footer className="mt-[60px] text-muted text-sm">
        <p>&copy; {new Date().getFullYear()} Purushottam Edits. All Rights Reserved.</p>
      </footer>
    </section>
  );
};

export default Contact;
