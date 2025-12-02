import React from 'react';
import { GraduationCap, Award } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div>
        <h2 className="text-3xl font-bold text-slate-100 mb-8 flex items-center gap-3">
          <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
          Education
        </h2>
        
        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
              <GraduationCap size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100">Amity University</h3>
              <p className="text-slate-400">Patna, Bihar</p>
              <div className="mt-4 space-y-2">
                <p className="text-slate-200 font-medium">B.Tech in Computer Science Engineering</p>
                <p className="text-slate-400 text-sm">Feb 2025 | CGPA: 8.22/10</p>
                <div className="mt-4 pt-4 border-t border-slate-800">
                  <p className="text-sm text-slate-500">
                    <span className="font-semibold text-slate-400">Relevant Coursework:</span> DSA, OS, Computer Networks, DBMS, AI/ML
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-slate-100 mb-8 flex items-center gap-3">
          <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
          Certifications
        </h2>
        
        <div className="space-y-4">
          {[
            "Microsoft & LinkedIn – Career Essentials in Software Development",
            "Azure Fundamentals Certification (AZ-900) – Microsoft Certified",
            "CodeChef Skill Test (C++) – Scored 93% (Top Performer)",
            "Merit Certificate – Young Turks (Top 5.13 Lakh Participants)"
          ].map((cert, idx) => (
            <div key={idx} className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800 hover:bg-slate-900 transition-colors">
              <div className="flex-shrink-0 text-cyan-500">
                <Award size={20} />
              </div>
              <span className="text-slate-300">{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
