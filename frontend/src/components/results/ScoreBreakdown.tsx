import React from 'react';
import { ComponentScores } from '../../types';

interface ScoreBreakdownProps {
  scores: ComponentScores;
}

export const ScoreBreakdown: React.FC<ScoreBreakdownProps> = ({ scores }) => {
  const items = [
    { label: 'Technical Skills', weight: '45%', score: scores.skills_score, color: 'bg-brand-600' },
    { label: 'Education Match', weight: '15%', score: scores.education_score, color: 'bg-emerald-600' },
    { label: 'Experience Match', weight: '15%', score: scores.experience_score, color: 'bg-indigo-600' },
    { label: 'Project Relevance', weight: '10%', score: scores.project_score, color: 'bg-purple-600' },
    { label: 'Certifications', weight: '10%', score: scores.certification_score, color: 'bg-amber-600' },
    { label: 'General Criteria', weight: '5%', score: scores.other_score, color: 'bg-slate-600' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900">Score Component Breakdown</h3>
        <span className="text-xs font-semibold text-slate-500">Transparent Weighted Model</span>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700 flex items-center space-x-1.5">
                <span>{item.label}</span>
                <span className="text-slate-400 font-normal">({item.weight} weight)</span>
              </span>
              <span className="text-slate-900 font-bold">{item.score}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${item.color} rounded-full transition-all duration-700 ease-out`}
                style={{ width: `${item.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
