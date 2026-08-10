import React from 'react';
import { SkillGapItem } from '../../types';
import { Target, BookOpen, Route, AlertTriangle } from 'lucide-react';

interface SkillGapListProps {
  skillGaps: SkillGapItem[];
}

export const SkillGapList: React.FC<SkillGapListProps> = ({ skillGaps }) => {
  const getPriorityBadge = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Target className="w-5 h-5 text-brand-600" />
          <h3 className="text-lg font-bold text-slate-900">Prioritized Skill Gap Action Plan</h3>
        </div>
        <span className="text-xs text-slate-500 font-medium">Ranked by hiring impact</span>
      </div>

      {skillGaps.length === 0 ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center text-sm font-semibold text-emerald-800">
          No critical skill gaps identified for this role!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillGaps.map((gap, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-base">{gap.skill}</h4>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${getPriorityBadge(gap.priority)}`}>
                  {gap.priority} Priority
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="font-semibold text-slate-700 flex items-center space-x-1.5 mb-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                    <span>Why it matters:</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{gap.why_it_matters}</p>
                </div>

                <div className="bg-brand-50/50 p-2.5 rounded-xl border border-brand-100">
                  <div className="font-semibold text-brand-800 flex items-center space-x-1.5 mb-1">
                    <BookOpen className="w-3.5 h-3.5 text-brand-600" />
                    <span>What to learn:</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{gap.what_to_learn}</p>
                </div>

                <div className="bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100">
                  <div className="font-semibold text-emerald-800 flex items-center space-x-1.5 mb-1">
                    <Route className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Suggested Learning Path:</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{gap.suggested_path}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
