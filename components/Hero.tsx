
import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '../assets/images2.png';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-start px-3 xs:px-4 sm:px-6 relative overflow-hidden bg-[#0F0F0F] pb-16 sm:pb-20 pt-24 sm:pt-28 md:pt-32 lg:pt-36">
      <style>
        {`
          @keyframes wave {
            0% { transform: rotate(0.0deg); }
            10% { transform: rotate(14.0deg); }
            20% { transform: rotate(-8.0deg); }
            30% { transform: rotate(14.0deg); }
            40% { transform: rotate(-4.0deg); }
            50% { transform: rotate(10.0deg); }
            60% { transform: rotate(0.0deg); }
            100% { transform: rotate(0.0deg); }
          }
          .animate-wave {
            animation: wave 2.5s infinite;
            transform-origin: 70% 70%;
            display: inline-block;
          }
        `}
      </style>
      
      <div className="absolute left-[10%] top-[15%] w-3 h-3 bg-accent rounded-full hidden md:block shadow-[0_0_15px_rgba(255,77,148,0.5)]"></div>
      
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] items-center gap-2 sm:gap-4 md:gap-8 lg:gap-12 xl:gap-16 relative z-10 px-2">
        
        {/* Left Text Column */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col items-center md:items-end justify-center text-center md:text-right order-2 md:order-1"
        >
          <span className="text-white/80 font-bold uppercase tracking-widest text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl mb-1 sm:mb-2 md:mb-4">ANNISA AULIA WARDANI</span>
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bebas leading-[0.8] tracking-tight text-white select-none">
            DIGITAL
          </h1>
        </motion.div>

        {/* Center Image Column */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative flex justify-center order-1 md:order-2 my-6 md:my-0"
        >
          <div className="w-[200px] h-[250px] xs:w-[220px] xs:h-[280px] sm:w-[260px] sm:h-[320px] md:w-[280px] md:h-[350px] lg:w-[320px] lg:h-[400px] xl:w-[350px] xl:h-[440px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.4)] relative z-10 border border-white/10 group">
            <img 
              src={heroImage} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              alt="Annisa Aulia Wardani"
            />
          </div>
          
          {/* Hi / Waving Hand Badge Overlay */}
          <motion.div 
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
            className="absolute -bottom-4 -left-3 xs:-bottom-5 xs:-left-4 sm:-bottom-6 sm:-left-6 md:-bottom-7 md:-left-7 w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-accent rounded-full flex items-center justify-center z-20 shadow-2xl border-2 sm:border-4 border-[#0F0F0F] transition-all duration-500 group cursor-pointer overflow-hidden"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <span className="absolute text-white font-black text-sm xs:text-lg sm:text-2xl md:text-3xl lg:text-4xl tracking-tighter transition-all duration-300 group-hover:opacity-0 group-hover:scale-0">
                Hi
              </span>
              <span className="absolute text-lg xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 animate-wave">
                👋
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Text Column */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          className="flex flex-col items-center md:items-start justify-center text-center md:text-left order-3"
        >
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bebas leading-[0.8] tracking-tight text-white select-none">
            MARKETING
          </h1>
          <p className="text-white/60 text-xs xs:text-sm sm:text-base md:text-lg max-w-[180px] xs:max-w-[200px] sm:max-w-[220px] md:max-w-[260px] mt-2 sm:mt-4 font-medium leading-relaxed italic">
            "Turning ideas into scroll-stopping brands ✨"
          </p>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex items-center"
      >
        <div className="w-8 h-4 sm:w-10 sm:h-5 bg-accent/20 rounded-full p-0.5 sm:p-1 flex items-center justify-end border border-accent/30 cursor-pointer">
          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-accent rounded-full shadow-[0_0_8px_rgba(255,77,148,0.5)]"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
