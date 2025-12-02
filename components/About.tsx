import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
      <h2 className="text-3xl font-bold text-slate-100 mb-6 flex items-center gap-3">
        <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
        About Me
      </h2>
      <p className="text-slate-300 leading-relaxed text-lg">
        Innovative and results-driven Software Engineer with expertise in Full Stack Development, .NET, Java, Android, and AI/ML concepts. 
        Seeking a Software Engineer role to leverage my problem-solving skills and software engineering experience to build scalable and 
        high-impact solutions in cloud-based, AI-driven automation and DevOps environments.
      </p>
    </div>
  );
};
