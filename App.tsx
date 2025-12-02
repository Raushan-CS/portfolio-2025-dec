import React from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { ChatAssistant } from './components/ChatAssistant';
import { Navbar } from './components/Navbar';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 pb-24">
        <section id="hero" className="pt-20">
          <Hero />
        </section>
        <section id="about" className="scroll-mt-24">
          <About />
        </section>
        <section id="skills" className="scroll-mt-24">
          <Skills />
        </section>
        <section id="experience" className="scroll-mt-24">
          <Experience />
        </section>
        <section id="projects" className="scroll-mt-24">
          <Projects />
        </section>
        <section id="education" className="scroll-mt-24">
          <Education />
        </section>
        <section id="contact" className="scroll-mt-24">
          <Contact />
        </section>
      </main>
      
      <footer className="border-t border-slate-800 bg-slate-900 py-8 mt-24">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500">
          <p>© {new Date().getFullYear()} Raushan Kumar. All rights reserved.</p>
        </div>
      </footer>

      <ChatAssistant />
    </div>
  );
};

export default App;