import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { ComparisonItem, JobRole } from '../types';
import { BarChart3, CheckCircle2, ArrowRight, Sparkles, Building2, AlertCircle } from 'lucide-react';

export const ComparePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const resumeIdParam = searchParams.get('resume_id');

  const [comparisons, setComparisons] = useState<ComparisonItem[]>([]);
  const [availableJobs, setAvailableJobs] = useState<JobRole[]>([]);
  const [selectedRoleIds, setSelectedRoleIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchInitial();
  }, []);

  const fetchInitial = async () => {
    try {
      const jobs = await api.getJobs();
      setAvailableJobs(jobs);

      // Default select first 4 roles
      const defaultIds = jobs.slice(0, 4).map((j) => j.id);
      setSelectedRoleIds(defaultIds);

      if (resumeIdParam) {
        runComparison(Number(resumeIdParam), defaultIds);
      }
    } catch (err) {
      console.error('Failed to load comparison data:', err);
    }
  };

  const runComparison = async (resId: number, roleIds: number[]) => {
    try {
      setIsLoading(true);
      const res = await api.compareJobRoles(resId, roleIds);
      setComparisons(res.comparisons);
      setIsLoading(false);
    } catch (err) {
      console.error('Failed comparison:', err);
      setIsLoading(false);
    }
  };

  const handleToggleRole = (id: number) => {
    const next = selectedRoleIds.includes(id)
      ? selectedRoleIds.filter((r) => r !== id)
      : [...selectedRoleIds, id];
    setSelectedRoleIds(next);

    if (resumeIdParam) {
      runComparison(Number(resumeIdParam), next);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-brand-50 text-brand-700 px-3.5 py-1 rounded-full text-xs font-bold border border-brand-200">
          <BarChart3 className="w-4 h-4 text-brand-600" />
          <span>Multi-Role Career Path Matrix</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Compare Job Roles & Career Paths
        </h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto">
          Compare your current resume eligibility across multiple target positions to discover your highest matching career opportunity.
        </p>
      </div>

      {!resumeIdParam ? (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-8 text-center space-y-4 max-w-xl mx-auto">
          <AlertCircle className="w-8 h-8 text-amber-600 mx-auto" />
          <h3 className="text-base font-bold text-amber-900">Upload Resume First</h3>
          <p className="text-xs text-amber-800">
            To compare your eligibility across job roles, first upload your resume on the Analyze page.
          </p>
          <Link
            to="/analyze"
            className="inline-flex items-center space-x-2 bg-brand-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>Upload Resume to Start Comparison</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Role selector checkboxes */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Select Job Roles to Compare:</h3>
            <div className="flex flex-wrap gap-2">
              {availableJobs.map((j) => {
                const isSelected = selectedRoleIds.includes(j.id);
                return (
                  <button
                    key={j.id}
                    onClick={() => handleToggleRole(j.id)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition flex items-center space-x-1.5 ${
                      isSelected
                        ? 'bg-brand-600 text-white border-brand-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>
                      {j.company_name} - {j.title}
                    </span>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comparisons Output */}
          {isLoading ? (
            <div className="text-center py-16">
              <div className="w-10 h-10 border-4 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-xs text-slate-500 font-semibold">Comparing resume across selected roles...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {comparisons.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-lg w-fit">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{item.company_name}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">{item.job_title}</h3>

                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center space-y-1">
                      <span className="text-3xl font-extrabold text-slate-900">{item.overall_score}%</span>
                      <span className="text-xs font-bold block text-brand-700">{item.match_status}</span>
                    </div>

                    {item.top_missing_skills.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[11px] font-semibold text-slate-400">Top Missing Skills:</span>
                        <div className="flex flex-wrap gap-1">
                          {item.top_missing_skills.map((sk) => (
                            <span key={sk} className="text-[11px] bg-rose-50 text-rose-700 font-semibold px-2 py-0.5 rounded border border-rose-100">
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
