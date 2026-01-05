
import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  const tools = [
    { 
      name: 'Meta Suite', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg', 
      color: 'bg-lavender' 
    },
    { 
      name: 'Canva', 
      icon: 'https://cdn.worldvectorlogo.com/logos/canva-1.svg', 
      color: 'bg-sky' 
    },
    { 
      name: 'CapCut', 
      icon: 'https://seeklogo.com/images/C/capcut-logo-1B7E9E7E5B-seeklogo.com.png', 
      color: 'bg-peach' 
    },
    { 
      name: 'Figma', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', 
      color: 'bg-softYellow' 
    },
    { 
      name: 'Photoshop', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg', 
      color: 'bg-pink-100' 
    },
    { 
      name: 'G-Workspace', 
      icon: 'https://seeklogo.com/images/G/google-workspace-logo-1B7E9E7E5B-seeklogo.com.png', 
      color: 'bg-orange-100' 
    },
  ];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t-2 border-dark/5 overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-4 py-1 bg-peach rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-dark mb-4">Career Timeline</div>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase mb-10 sm:mb-16 leading-[0.9]">Experience That <br /> <span className="text-accent">Shapes results</span></h2>
          <div className="space-y-8 sm:space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div 
                key={idx} 
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex justify-between items-start gap-4 sm:gap-10"
              >
                <div className="flex gap-4 sm:gap-6">
                  <div className="shrink-0 mt-1 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl sm:rounded-2xl border-2 border-dark/5 flex items-center justify-center font-black text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-sm text-sm sm:text-base">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-2xl font-black uppercase tracking-tight text-dark leading-tight">{exp.role}</h3>
                    <p className="text-accent font-bold text-xs sm:text-sm mb-1 sm:mb-2">{exp.company}</p>
                    <span className="text-dark/30 font-black text-[8px] sm:text-[10px] uppercase tracking-widest">{exp.period}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-card rounded-[2.5rem] sm:rounded-[3rem] p-6 sm:p-12 border-2 border-dark/5"
        >
          <h2 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase mb-4 sm:mb-6 leading-tight">THE TOOLS OF <br /> MY TRADE</h2>
          <p className="text-dark/50 mb-8 sm:mb-12 font-medium text-sm sm:text-base">
            Efficient execution requires the right toolkit. These are the softwares I master to deliver scroll-stopping brands.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {tools.map((tool, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ scale: 1.05, rotate: 2 }}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={`${tool.color} p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 border-dark/5 hover:border-accent transition-all duration-300 group cursor-default shadow-sm`}
              >
                <div className="text-2xl sm:text-3xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform inline-block w-8 h-8 sm:w-10 sm:h-10">
                  <img 
                    src={tool.icon} 
                    alt={tool.name} 
                    className="w-full h-full object-contain"
                  />
                </div>
                <h4 className="text-[10px] sm:text-xs font-black uppercase tracking-tight text-dark leading-tight">{tool.name}</h4>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 sm:mt-12 pt-8 sm:mt-12 border-t border-dark/5">
             <h4 className="text-[10px] font-black uppercase tracking-widest text-dark/30 mb-4 sm:mb-6">Core Proficiencies:</h4>
             <div className="flex flex-wrap gap-2">
                {['Brand Positioning', 'Content Strategy', 'B2B Marketing', 'Market Research', 'Campaign Planning'].map((skill, i) => (
                  <motion.span 
                    key={i} 
                    whileHover={{ scale: 1.1, backgroundColor: '#FF4D94', color: '#FFF' }}
                    className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white rounded-full text-[8px] sm:text-[10px] font-bold border border-dark/5 shadow-sm text-dark/60 cursor-default transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
