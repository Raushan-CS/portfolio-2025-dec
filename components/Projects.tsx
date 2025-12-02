import React from 'react';
import { PROJECTS_DATA } from '../constants';
import { FolderGit2, ExternalLink } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-100 mb-12 flex items-center gap-3">
        <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
        Featured Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS_DATA.map((project, index) => (
          <div key={index} className="group bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all hover:shadow-xl hover:shadow-cyan-500/10 flex flex-col h-full">
            <div className="h-48 overflow-hidden bg-slate-800 relative">
               <div className="absolute inset-0 bg-slate-800 flex items-center justify-center text-slate-600 group-hover:text-cyan-500 transition-colors">
                 <FolderGit2 size={48} />
               </div>
               {/* In a real app, you'd use actual screenshots here */}
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-cyan-500 mb-4 font-mono">{project.tech}</p>
              <p className="text-slate-400 mb-6 flex-1">
                {project.description}
              </p>
              
              <div className="mt-auto">
                <a href="#" className="inline-flex items-center text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  View Details <ExternalLink size={14} className="ml-1" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
