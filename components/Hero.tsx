import React, { useState } from 'react';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

export const Hero: React.FC = () => {
  // Priority: 1. Local file, 2. GitHub Profile, 3. Generated Avatar
  const [imgSrc, setImgSrc] = useState("/profile.jpg");

  const handleImgError = () => {
    if (imgSrc === "/profile.jpg") {
      // If local file fails, try GitHub profile picture
      setImgSrc("https://github.com/Raushan-CS.png");
    } else if (imgSrc === "https://github.com/Raushan-CS.png") {
      // If GitHub fails, fallback to generated avatar
      setImgSrc("https://ui-avatars.com/api/?name=Raushan+Kumar&background=0891b2&color=fff&size=512");
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between py-12 md:py-24 gap-12">
      <div className="flex-1 text-center md:text-left">
        <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-cyan-400 uppercase bg-cyan-500/10 rounded-full">
          Software Engineer
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-slate-100 tracking-tight mb-6">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Raushan Kumar</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl leading-relaxed">
          Innovative Software Engineer specializing in Full Stack Development, .NET, and AI/ML. 
          Building scalable solutions with modern technologies.
        </p>
        
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
          <a 
            href="#projects" 
            className="px-6 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
          >
            View Projects <ArrowRight size={18} />
          </a>
          <a 
            href={SOCIAL_LINKS.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all border border-slate-700"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a 
            href={SOCIAL_LINKS.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all border border-slate-700"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a 
            href={`mailto:${SOCIAL_LINKS.email}`} 
            className="p-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all border border-slate-700"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      <div className="relative flex-shrink-0 w-64 h-64 md:w-80 md:h-80">
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full blur-2xl opacity-20 animate-pulse"></div>
        <img 
          src={imgSrc}
          alt="Raushan Kumar" 
          className="relative w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-2xl"
          onError={handleImgError}
        />
      </div>
    </div>
  );
};