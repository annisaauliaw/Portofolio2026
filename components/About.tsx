
import React from 'react';
import { motion } from 'framer-motion';
import aboutImage from '../assets/images1.jpg';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t-2 border-dark/5 overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-6 sm:space-y-10 order-2 lg:order-1 text-center lg:text-left"
        >
          <div>
            <div className="inline-block px-4 py-1 bg-lavender rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-accent mb-4">The Story So Far</div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase leading-[0.9]">Meet Annisa Aulia Wardani</h2>
          </div>
          
          <div className="space-y-4 sm:space-y-6">
            <p className="text-dark/70 text-lg sm:text-xl font-semibold leading-relaxed">
              I'm a Digital Marketing specialist with a creative heart and a strategic mind. With over a year of corporate experience and 4+ years as a freelance designer, I know how to make brands pop in a digital-first world.
            </p>
            <p className="text-dark/50 text-sm sm:text-base font-medium">
              I specialize in building bridges between brands and their audiences, specifically within B2B campaigns, the F&B industry, and the luxury wedding market. I'm a growth-minded individual who thrives in both independent and collaborative environments.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {[
              { val: '1+', label: 'Year Corp Exp', color: 'text-accent' },
              { val: '4+', label: 'Years Design', color: 'text-sky' },
              { val: '150%', label: 'Growth Boost', color: 'text-peach' },
              { val: 'B2B', label: 'Expertise', color: 'text-lavender' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5, scale: 1.05 }}
                className="p-3 sm:p-4 bg-white rounded-2xl border-2 border-dark/5 shadow-sm"
              >
                <div className={`${stat.color} text-2xl sm:text-3xl font-black mb-1`}>{stat.val}</div>
                <div className="text-dark/40 text-[8px] sm:text-[9px] font-black uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 pt-4">
            <div className="bg-card px-4 py-2 sm:px-6 sm:py-3 rounded-full border border-dark/5 text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-dark/40 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Available
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 sm:px-8 sm:py-3 rounded-full bg-accent text-white font-black uppercase tracking-widest text-[9px] sm:text-[10px] transition-all shadow-lg shadow-accent/20"
            >
              Download CV
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full max-w-[320px] sm:max-w-md relative order-1 lg:order-2"
        >
           <div className="absolute -top-6 -right-6 sm:-top-10 sm:-right-10 w-24 h-24 sm:w-40 sm:h-40 bg-peach/20 rounded-full blur-3xl -z-10"></div>
           <div className="aspect-square bg-white p-2 sm:p-4 rounded-[3rem] sm:rounded-[4rem] shadow-2xl border-2 border-dark/5 rotate-3 hover:rotate-0 transition-transform duration-700">
             <div className="w-full h-full bg-peach rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden">
                <img 
                  src={aboutImage} 
                  className="w-full h-full object-cover"
                  alt="Annisa"
                />
             </div>
           </div>
           
           <motion.div 
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-xl border-2 border-dark/5 -rotate-12"
           >
             <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-tighter text-accent">Strategic Thinking 🧠</span>
           </motion.div>
           <motion.div 
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="absolute top-1/2 -right-8 sm:-right-12 bg-white p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-xl border-2 border-dark/5 rotate-6"
           >
             <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-tighter text-sky">Creative Execution ⚡</span>
           </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
