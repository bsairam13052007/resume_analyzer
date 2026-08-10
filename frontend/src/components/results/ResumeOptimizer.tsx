import React from 'react';
import { ResumeImprovementItem } from '../../types';
import { Sparkles, ArrowRight, FileCheck, HelpCircle } from 'lucide-react';

interface ResumeOptimizerProps {
  improvements: ResumeImprovementItem[];
  recommendations: string[];
}

export const ResumeOptimizer: React.FC<ResumeOptimizerProps> = ({ improvements, recommendations }) => {
  return (
    <div className="space-y-6">
      {/* Resume Improvement Section */}
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-800">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-indigo-500/30 p-2 rounded-xl text-indigo-300 border border-indigo-400/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Improve Your Resume</h3>
            <p className="text-xs text-indigo-200">AI-driven actionable suggestions to optimize bullet points and impact metrics</p>
          </div>
        </div>

        <div className="space-y-4 mt-6">
          {improvements.map((item, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-300 bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-400/30">
                  {item.section}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="bg-slate-900/60 p-3.5 rounded-xl border border-rose-500/30 space-y-1">
                  <div className="text-xs font-bold text-rose-300 flex items-center space-x-1">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Current Weak Description:</span>
                  </div>
                  <p className="text-xs text-slate-300 italic font-mono">"{item.current_issue}"</p>
                </div>

                <div className="bg-emerald-950/60 p-3.5 rounded-xl border border-emerald-500/40 space-y-1">
                  <div className="text-xs font-bold text-emerald-300 flex items-center space-x-1">
                    <FileCheck className="w-3.5 h-3.5" />
                    <span>Suggested High-Impact Rewrite:</span>
                  </div>
                  <p className="text-xs text-emerald-100 font-medium">"{item.suggested_rewrite}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actionable Recommendations */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <h4 className="font-bold text-slate-900 text-base">Key Actionable Recommendations</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="flex items-start space-x-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <div className="bg-brand-100 text-brand-700 font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <p className="text-xs font-medium text-slate-700 leading-relaxed">{rec}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
