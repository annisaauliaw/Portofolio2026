
import React from 'react';
import { motion } from 'framer-motion';
import avatarImage from '../assets/images1.jpg';

const Navbar: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -100, x: '-50%', opacity: 0 }}
      animate={{ y: 0, x: '-50%', opacity: 1 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-2 xs:top-3 sm:top-4 md:top-6 lg:top-8 left-1/2 -translate-x-1/2 z-[100] w-[95%] xs:w-[92%] sm:w-[90%] md:w-fit"
    >
      <div className="bg-white/70 backdrop-blur-xl border border-dark/5 rounded-full px-2 xs:px-3 sm:px-4 md:px-5 py-1.5 xs:py-2 flex items-center justify-between md:justify-start gap-2 xs:gap-3 sm:gap-4 md:gap-8 lg:gap-12 xl:gap-16 shadow-xl shadow-accent/10">
        <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-3 md:gap-4 shrink-0">
          <div className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full overflow-hidden border-2 border-accent/20">
            <img src={avatarImage} alt="Annisa" className="w-full h-full object-cover" />
          </div>
          <span className="text-dark font-black text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs lg:text-sm tracking-tighter uppercase whitespace-nowrap">ANNISA AULIA WARDANI</span>
        </div>
        
        <div className="hidden md:flex gap-8">
          {['home', 'about', 'projects', 'contact'].map((item) => (
            <a 
              key={item}
              href={`#${item}`} 
              className="text-dark/60 hover:text-accent text-[10px] font-black uppercase tracking-[0.2em] transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <motion.a 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="#contact" 
          className="bg-accent text-white px-4 sm:px-6 py-2 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest hover:bg-dark transition-all shadow-md shadow-accent/20 whitespace-nowrap"
        >
          Work with me
        </motion.a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
