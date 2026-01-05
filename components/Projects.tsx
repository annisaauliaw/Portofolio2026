
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t-2 border-dark/5 overflow-hidden">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12 sm:mb-20 flex flex-col md:flex-row justify-between items-center md:items-end gap-8 text-center md:text-left"
      >
        <div className="max-w-2xl">
          <span className="text-accent font-black text-xs uppercase tracking-[0.3em] mb-4 block">PORTFOLIO</span>
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] sm:leading-[0.8] mb-6">WORK I'M <br /> <span className="text-accent">PROUD OF</span></h2>
          <p className="text-dark/50 text-lg sm:text-xl font-medium max-w-lg mx-auto md:mx-0">
            Blending strategy with creativity to solve real business challenges and tell impactful stories.
          </p>
        </div>
        <div className="hidden sm:flex gap-4">
          <motion.div whileHover={{ scale: 1.1, rotate: 10 }} className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-lavender flex items-center justify-center text-xl lg:text-2xl shadow-lg border-2 border-white cursor-pointer transition-transform">✨</motion.div>
          <motion.div whileHover={{ scale: 1.1, rotate: -10 }} className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-peach flex items-center justify-center text-xl lg:text-2xl shadow-lg border-2 border-white cursor-pointer transition-transform">📈</motion.div>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 sm:gap-10">
        {PROJECTS.map((project, index) => (
          <motion.div 
            key={project.id} 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden border-2 border-dark/5 shadow-xl hover:shadow-accent/5 transition-all duration-500 flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img 
                src={project.imageUrl} 
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex gap-2">
                <span className="bg-white/90 backdrop-blur-md text-dark px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest shadow-lg">
                  {project.category}
                </span>
              </div>
            </div>
            
            <div className="p-6 sm:p-10 flex flex-col flex-1">
              <h3 className="text-xl sm:text-3xl font-black tracking-tighter uppercase mb-3 sm:mb-4 group-hover:text-accent transition-colors leading-tight">
                {project.title}
              </h3>
              <p className="text-dark/50 text-sm sm:text-base font-medium leading-relaxed mb-6 sm:mb-8">
                {project.description}
              </p>
              
              <div className="mt-auto">
                <motion.button 
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-3 text-dark font-black text-[10px] sm:text-xs uppercase tracking-widest group/btn"
                >
                  View Project
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent text-white flex items-center justify-center shadow-md">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 sm:mt-20 text-center">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 font-black text-white transition-all duration-200 bg-dark rounded-full hover:bg-accent focus:outline-none shadow-xl text-xs sm:text-sm"
        >
          <span className="absolute inset-0 w-full h-full -mt-1 ml-1 transition-all duration-300 bg-accent rounded-full group-hover:mt-0 group-hover:ml-0 -z-10"></span>
          SEE MORE PROJECTS
        </motion.button>
      </div>
    </section>
  );
};

export default Projects;
