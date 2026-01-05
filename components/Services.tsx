
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto border-t-2 border-dark/5 overflow-hidden">
      <div className="grid lg:grid-cols-[1fr,1.5fr] gap-12 lg:gap-20">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center lg:text-left"
        >
          <div className="lg:sticky lg:top-40">
            <span className="text-accent font-black text-xs uppercase tracking-[0.3em] mb-4 block">EXPERT SERVICES</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-6 sm:mb-8">
              HOW I CAN <br className="hidden lg:block" /> HELP YOUR <br className="hidden lg:block" /> <span className="text-accent">BRAND GROW</span>
            </h2>
            <p className="text-dark/50 text-lg sm:text-xl font-medium max-w-sm mx-auto lg:mx-0">
              As a Creative Executive, I combine strategic thinking with bold visual execution.
            </p>
            <motion.div 
              animate={{ rotate: [12, -12, 12] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="hidden lg:flex mt-12 w-32 h-32 bg-softYellow rounded-full items-center justify-center border-4 border-white shadow-xl"
            >
               <span className="text-4xl">🚀</span>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6"
        >
          {SERVICES.map((service, index) => {
            const colors = ['bg-lavender', 'bg-peach', 'bg-sky', 'bg-softYellow', 'bg-pink-100', 'bg-orange-100'];
            return (
              <motion.div 
                key={service.id} 
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`group p-6 sm:p-8 rounded-[2rem] ${colors[index % colors.length]} border-2 border-dark/5 hover:border-accent transition-all duration-300 cursor-pointer h-full flex flex-col`}
              >
                <div className="flex items-start justify-between mb-4 sm:mb-6">
                  <span className="text-dark font-black text-xl sm:text-2xl opacity-20">{service.number}</span>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center text-lg sm:text-xl shadow-sm">
                    {index === 0 ? '📊' : index === 1 ? '📱' : index === 2 ? '🎨' : index === 3 ? '📅' : index === 4 ? '✍️' : '🎬'}
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-black tracking-tighter uppercase mb-3 sm:mb-4 text-dark leading-tight">
                  {service.title}
                </h3>
                <p className="text-dark/60 text-xs sm:text-sm font-semibold leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
