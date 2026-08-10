import React from 'react';
import { JobRole } from '../../types';
import { X, Building2, Briefcase, GraduationCap, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface JobRequirementModalProps {
  job: JobRole | null;
  onClose: () => void;
  onCheckEligibility: (job: JobRole) => void;
}

export const JobRequirementModal: React.FC<JobRequirementModalProps> = ({
  job,
  onClose,
  onCheckEligibility,
}) => {
  if (!job) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full w-fit mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>{job.company_name || 'Company'}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{job.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-2 rounded-xl hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
          {job.description}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-xs text-slate-400 font-semibold flex items-center space-x-1">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Required Experience</span>
            </span>
            <p className="text-sm font-bold text-slate-800">{job.experience_required || '0-2 years'}</p>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-xs text-slate-400 font-semibold flex items-center space-x-1">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Required Education</span>
            </span>
            <p className="text-sm font-bold text-slate-800">{job.education_required || "Bachelor's Degree"}</p>
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <h4 className="font-bold text-slate-900 text-sm">Technical Skills & Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((sk) => (
              <span
                key={sk.id}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border flex items-center space-x-1 ${
                  sk.required
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-brand-50 text-brand-800 border-brand-200'
                }`}
              >
                <span>{sk.skill_name}</span>
                {sk.required && <span className="text-[10px] text-slate-400 uppercase font-normal">(Required)</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications */}
        {job.certifications.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Preferred Certifications</span>
            </h4>
            <div className="space-y-1.5">
              {job.certifications.map((c) => (
                <div key={c.id} className="text-xs bg-amber-50 text-amber-900 p-2.5 rounded-xl border border-amber-200 flex items-center space-x-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>{c.certification_name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onCheckEligibility(job);
            }}
            className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold px-6 py-2.5 rounded-xl shadow-md transition flex items-center space-x-1.5"
          >
            <span>Analyze Resume for this Role</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
