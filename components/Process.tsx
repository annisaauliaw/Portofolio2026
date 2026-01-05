
import React from 'react';
import { motion } from 'framer-motion';

const Process: React.FC = () => {
  const steps = [
    { num: '01.', title: 'RESEARCH & STRATEGY', desc: 'In this phase, I dive deep into understanding your business, target audience, and project goals.', color: 'bg-white text-dark' },
    { num: '02.', title: 'CONCEPT & IDEATION', desc: 'Here, I brainstorm and develop creative concepts that align with your vision. Initial sketches are refined.', color: 'bg-accent text-white' },
    { num: '03.', title: 'FEEDBACK & REFINEMENT', desc: 'Collaboration is key. I review the design with you, gather feedback, and refine the work.', color: 'bg-[#1A1A1A] text-white' },
    { num: '04.', title: 'TESTING & OPTIMIZATION', desc: 'I conduct thorough testing to identify and resolve any performance or usability issues.', color: 'bg-peach text-dark' },
    { num: '05.', title: 'LAUNCH & DELIVERY', desc: 'Once everything is finalized, the project is launched and delivered to you.', color: 'bg-lavender text-dark' },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t-2 border-dark/5 overflow-hidden">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl mb-16"
      >
        <span className="text-accent font-black text-xs uppercase tracking-[0.3em] mb-4 block">WORKFLOW</span>
        <h2 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase mb-6 leading-[0.9]">DESIGN WITH <br /> STRATEGY AND <span className="text-accent">CREATIVITY</span></h2>
        <p className="text-dark/50 text-lg sm:text-xl font-medium">
          My process blends strategy and creativity to address challenges, craft solutions, and deliver designs that effectively communicate your message.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {steps.map((step, idx) => (
          <motion.div 
            key={idx} 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            className={`p-8 rounded-[2.5rem] flex flex-col justify-between min-h-[320px] shadow-sm border border-dark/5 ${step.color}`}
          >
            <span className="text-5xl font-black opacity-30">{step.num}</span>
            <div>
              <h3 className="text-xl font-black uppercase mb-4 leading-tight tracking-tighter">{step.title}</h3>
              <p className="text-xs font-semibold leading-relaxed opacity-80">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Process;
