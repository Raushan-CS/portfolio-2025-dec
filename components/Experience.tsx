import React from 'react';
import { EXPERIENCE_DATA } from '../constants';
import { Briefcase } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-100 mb-12 flex items-center gap-3">
        <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
        Work Experience
      </h2>

      <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 space-y-12">
        {EXPERIENCE_DATA.map((job, index) => (
          <div key={index} className="relative pl-8 md:pl-12">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-950"></div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-100">{job.role}</h3>
              <span className="text-sm font-medium text-cyan-400 bg-cyan-950/30 px-3 py-1 rounded-full w-fit mt-1 sm:mt-0">
                {job.period}
              </span>
            </div>
            
            <div className="text-lg text-slate-300 font-medium mb-4 flex items-center gap-2">
              <Briefcase size={16} className="text-slate-500" />
              {job.company}
            </div>
            
            <p className="text-slate-400 mb-4 leading-relaxed">
              {job.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {job.technologies.map((tech) => (
                <span key={tech} className="text-xs font-medium text-slate-500 bg-slate-900 border border-slate-800 px-2 py-1 rounded">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
