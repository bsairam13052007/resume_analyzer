import React from 'react';
import { SkillMatchDetails } from '../../types';
import { CheckCircle2, ArrowRight, XCircle, Sparkles } from 'lucide-react';

interface SkillMatrixProps {
  details: SkillMatchDetails;
}

export const SkillMatrix: React.FC<SkillMatrixProps> = ({ details }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Exact Matched Skills */}
      <div className="bg-emerald-50/50 border border-emerald-200/80 rounded-2xl p-5 space-y-3">
        <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Exact Matched Skills ({details.matched_skills.length})</span>
        </div>
        <p className="text-xs text-emerald-700">Skills present in your resume that directly match job criteria.</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {details.matched_skills.length > 0 ? (
            details.matched_skills.map((skill) => (
              <span
                key={skill}
                className="bg-white text-emerald-800 border border-emerald-200 text-xs font-semibold px-2.5 py-1 rounded-lg shadow-2xs"
              >
                ✓ {skill}
              </span>
            ))
          ) : (
            <span className="text-xs text-slate-400 italic">No direct exact matches found</span>
          )}
        </div>
      </div>

      {/* Related Matched Skills */}
      <div className="bg-blue-50/50 border border-blue-200/80 rounded-2xl p-5 space-y-3">
        <div className="flex items-center space-x-2 text-blue-800 font-bold text-sm">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span>Related / Transferable ({details.related_skills.length})</span>
        </div>
        <p className="text-xs text-blue-700">Skills you possess that map to required technologies.</p>
        <div className="space-y-2 pt-1">
          {details.related_skills.length > 0 ? (
            details.related_skills.map((rel, idx) => (
              <div
                key={idx}
                className="bg-white border border-blue-200 p-2 rounded-xl text-xs flex items-center justify-between shadow-2xs"
              >
                <span className="font-semibold text-slate-800">{rel.candidate_skill}</span>
                <ArrowRight className="w-3.5 h-3.5 text-blue-500 mx-1 flex-shrink-0" />
                <span className="font-semibold text-blue-700">{rel.required_skill}</span>
              </div>
            ))
          ) : (
            <span className="text-xs text-slate-400 italic">No transferable skill mappings needed</span>
          )}
        </div>
      </div>

      {/* Missing Skills */}
      <div className="bg-rose-50/50 border border-rose-200/80 rounded-2xl p-5 space-y-3">
        <div className="flex items-center space-x-2 text-rose-800 font-bold text-sm">
          <XCircle className="w-4 h-4 text-rose-600" />
          <span>Missing Skills ({details.missing_skills.length})</span>
        </div>
        <p className="text-xs text-rose-700">Skills required by company not found on your resume.</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {details.missing_skills.length > 0 ? (
            details.missing_skills.map((skill) => (
              <span
                key={skill}
                className="bg-white text-rose-800 border border-rose-200 text-xs font-semibold px-2.5 py-1 rounded-lg shadow-2xs"
              >
                ✕ {skill}
              </span>
            ))
          ) : (
            <span className="text-xs text-emerald-600 font-semibold">🎉 All core required skills matched!</span>
          )}
        </div>
      </div>
    </div>
  );
};
