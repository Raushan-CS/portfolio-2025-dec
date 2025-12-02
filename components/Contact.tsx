import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

export const Contact: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 md:p-12 rounded-3xl border border-slate-800 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6">Let's Work Together</h2>
      <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-lg">
        I'm always interested in hearing about new projects and opportunities. 
        Whether you have a question or just want to say hi, feel free to reach out!
      </p>
      
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
        <a href={`mailto:${SOCIAL_LINKS.email}`} className="flex flex-col items-center gap-3 group">
          <div className="p-4 rounded-full bg-slate-800 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all">
            <Mail size={24} />
          </div>
          <span className="text-slate-300 group-hover:text-cyan-400 transition-colors">{SOCIAL_LINKS.email}</span>
        </a>
        
        <div className="flex flex-col items-center gap-3 group cursor-default">
          <div className="p-4 rounded-full bg-slate-800 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all">
            <Phone size={24} />
          </div>
          <span className="text-slate-300 group-hover:text-cyan-400 transition-colors">{SOCIAL_LINKS.phone}</span>
        </div>

        <div className="flex flex-col items-center gap-3 group cursor-default">
          <div className="p-4 rounded-full bg-slate-800 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all">
            <MapPin size={24} />
          </div>
          <span className="text-slate-300 group-hover:text-cyan-400 transition-colors">Patna, India</span>
        </div>
      </div>
    </div>
  );
};
