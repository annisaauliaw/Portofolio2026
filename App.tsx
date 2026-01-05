
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Projects from './components/Projects';
import Process from './components/Process';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-accent selection:text-white bg-white text-dark">
      <div className="fixed inset-0 bg-grainy pointer-events-none opacity-20 z-50"></div>
      
      <Navbar />
      
      <main>
        <Hero />
        <div className="bg-white text-dark relative z-10">
            <Services />
            <About />
            <Projects />
            <Process />
            <Experience />
            <Contact />
        </div>
      </main>

      <Footer />

      {/* Floating Action Badge - Gen Z Inspired */}
      <div className="fixed right-6 bottom-12 z-40 hidden lg:flex flex-col gap-4 items-end">
        <div className="bg-softYellow text-dark p-4 rounded-[2rem] text-[10px] font-bold shadow-xl rotate-3 border-2 border-dark/5">
          <div className="flex flex-col items-center">
            <span className="text-accent uppercase tracking-widest mb-2">Open to work ✨</span>
            <div className="flex -space-x-2">
               <img src="https://picsum.photos/id/102/40/40" className="w-8 h-8 rounded-full border-2 border-white" alt="Team" />
               <img src="https://picsum.photos/id/103/40/40" className="w-8 h-8 rounded-full border-2 border-white" alt="Team" />
               <img src="https://picsum.photos/id/104/40/40" className="w-8 h-8 rounded-full border-2 border-white" alt="Team" />
            </div>
          </div>
        </div>
        <button className="bg-accent text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-lg hover:scale-110 transition-transform active:scale-95 border-b-4 border-dark/20">
          Book a Call 🚀
        </button>
      </div>

      {/* Background Decorative Blobs */}
      <div className="fixed top-[10%] -left-20 w-96 h-96 bg-lavender/30 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="fixed bottom-[10%] -right-20 w-96 h-96 bg-peach/30 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
    </div>
  );
};

export default App;
