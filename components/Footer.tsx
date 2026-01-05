
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-16 sm:pt-20 pb-10 sm:pb-12 px-4 sm:px-6 bg-white border-t-2 border-dark/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 sm:mb-16 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-accent rounded-full flex items-center justify-center text-white text-xl sm:text-2xl font-black shadow-lg shrink-0">A</div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tighter uppercase leading-none">Annisa Aulia Wardani</h2>
              <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-accent">Creative Executive</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <a href="#" className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-dark/40 hover:text-accent transition-colors">Instagram</a>
            <a href="#" className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-dark/40 hover:text-accent transition-colors">LinkedIn</a>
            <a href="#" className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-dark/40 hover:text-accent transition-colors">Twitter (X)</a>
            <a href="#" className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-dark/40 hover:text-accent transition-colors">Behance</a>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center pt-8 sm:pt-10 border-t border-dark/5 text-dark/30 text-[7px] sm:text-[9px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] gap-4 sm:gap-6 text-center">
          <p>© 2026 ANNISA AULIA WARDHANI. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-2">
            CRAFTED WITH <span className="text-accent text-sm sm:text-lg">✨</span> AND <span className="text-accent text-sm sm:text-lg">💖</span> IN INDONESIA
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
