
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t-2 border-dark/5 overflow-hidden">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-accent rounded-[2.5rem] sm:rounded-[4rem] p-6 sm:p-12 md:p-20 relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-32 h-32 sm:w-64 sm:h-64 bg-white/10 rounded-full -mr-16 -mt-16 sm:-mr-32 sm:-mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-64 sm:h-64 bg-dark/10 rounded-full -ml-16 -mb-16 sm:-ml-32 sm:-mb-32 blur-3xl"></div>
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center relative z-10">
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex-1 text-white text-center lg:text-left"
          >
            <span className="inline-block bg-white text-accent px-4 py-1 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-6">Let's Connect</span>
            <h2 className="text-4xl sm:text-6xl md:text-[5rem] font-black tracking-tighter uppercase leading-[0.9] sm:leading-[0.8] mb-6 sm:mb-8">HAVE A COOL <br /> PROJECT IN <br /> <span className="text-dark">MIND?</span></h2>
            <p className="text-white/80 text-lg sm:text-xl font-semibold mb-8 sm:mb-12 max-w-md mx-auto lg:mx-0">
              I'm always open to talking about branding, digital marketing, or new disruptive ideas. 👋
            </p>
            
            <div className="space-y-4 sm:space-y-6 flex flex-col items-center lg:items-start">
               <motion.div whileHover={{ x: 10 }} className="flex items-center gap-3 sm:gap-4 group cursor-pointer w-fit">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-accent transition-all shrink-0">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  </div>
                  <span className="text-sm sm:text-lg font-bold">annisa.aulia@example.com</span>
               </motion.div>
               <motion.div whileHover={{ x: 10 }} className="flex items-center gap-3 sm:gap-4 group cursor-pointer w-fit">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-accent transition-all shrink-0">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </div>
                  <span className="text-sm sm:text-lg font-bold">LinkedIn Profile</span>
               </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex-1 w-full bg-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 md:p-14 shadow-2xl"
          >
            <h3 className="text-dark text-xl sm:text-3xl font-black tracking-tighter uppercase mb-6 sm:mb-10">DROP ME A LINE!</h3>
            <form className="space-y-4 sm:space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="w-full bg-lavender/30 border-2 border-dark/5 rounded-xl sm:rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 text-dark focus:outline-none focus:border-accent transition-colors font-bold text-sm" />
                <input type="email" placeholder="Email" className="w-full bg-lavender/30 border-2 border-dark/5 rounded-xl sm:rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 text-dark focus:outline-none focus:border-accent transition-colors font-bold text-sm" />
              </div>
              <div className="space-y-2">
                <select className="w-full bg-lavender/30 border-2 border-dark/5 rounded-xl sm:rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 text-dark focus:outline-none focus:border-accent transition-colors font-bold text-sm appearance-none">
                  <option>Project interest?</option>
                  <option>B2B Marketing Campaign</option>
                  <option>Social Media Revamp</option>
                  <option>Brand Identity</option>
                  <option>Digital Strategy</option>
                </select>
              </div>
              <div className="space-y-2">
                <textarea rows={3} placeholder="Your vision..." className="w-full bg-lavender/30 border-2 border-dark/5 rounded-xl sm:rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 text-dark focus:outline-none focus:border-accent transition-colors resize-none font-bold text-sm"></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-dark text-white hover:bg-accent px-8 py-4 sm:py-5 rounded-full font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs transition-all shadow-xl hover:-translate-y-1 active:translate-y-0"
              >
                SEND MESSAGE 🚀
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
