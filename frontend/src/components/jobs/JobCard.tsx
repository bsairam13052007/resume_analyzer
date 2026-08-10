import React from 'react';
import { JobRole } from '../../types';
import { Building2, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';

interface JobCardProps {
  job: JobRole;
  onSelect: (job: JobRole) => void;
  onCheckEligibility: (job: JobRole) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onSelect, onCheckEligibility }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-lg w-fit mb-1">
              <Building2 className="w-3.5 h-3.5" />
              <span>{job.company_name || 'Company'}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
          </div>
        </div>

        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {job.description || 'Explore requirements and skill expectations for this target role.'}
        </p>

        <div className="flex flex-wrap gap-2 text-xs text-slate-500 pt-1">
          <span className="flex items-center space-x-1 bg-slate-100 px-2.5 py-1 rounded-md font-medium">
            <Briefcase className="w-3 h-3 text-slate-400" />
            <span>{job.experience_required || '0-2 years'}</span>
          </span>
          <span className="flex items-center space-x-1 bg-slate-100 px-2.5 py-1 rounded-md font-medium">
            <GraduationCap className="w-3 h-3 text-slate-400" />
            <span>{job.education_required || "Bachelor's Degree"}</span>
          </span>
        </div>

        <div className="pt-2">
          <span className="text-xs font-semibold text-slate-400 block mb-1.5">Required Skills:</span>
          <div className="flex flex-wrap gap-1.5">
            {job.skills.slice(0, 5).map((sk) => (
              <span
                key={sk.id}
                className={`text-xs px-2 py-0.5 rounded font-medium border ${
                  sk.required
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {sk.skill_name}
              </span>
            ))}
            {job.skills.length > 5 && (
              <span className="text-xs text-slate-400 self-center font-medium">
                +{job.skills.length - 5} more
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2 pt-2 border-t border-slate-100">
        <button
          onClick={() => onSelect(job)}
          className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold py-2 px-3 rounded-xl transition"
        >
          View Details
        </button>
        <button
          onClick={() => onCheckEligibility(job)}
          className="flex-1 bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold py-2 px-3 rounded-xl shadow-sm transition flex items-center justify-center space-x-1"
        >
          <span>Check Eligibility</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
