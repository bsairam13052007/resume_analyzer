import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { AnalysisResponse } from '../types';
import { History, ArrowRight, Building2, Calendar, Award, AlertCircle } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const [analyses, setAnalyses] = useState<AnalysisResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setIsLoading(true);
      const data = await api.getAnalyses();
      setAnalyses(data);
      setIsLoading(false);
    } catch (err) {
      console.error('Failed to load analysis history:', err);
      setIsLoading(false);
    }
  };

  const getBadge = (status: string) => {
    switch (status) {
      case 'Excellent Match':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Good Match':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Moderate Match':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      default:
        return 'bg-rose-100 text-rose-800 border-rose-300';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-brand-700 font-bold text-xs bg-brand-50 px-3 py-1 rounded-full w-fit mb-1">
            <History className="w-3.5 h-3.5" />
            <span>Analysis Archive</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Analysis History</h1>
          <p className="text-slate-500 text-xs mt-1">Review previous eligibility reports and track profile progress over time.</p>
        </div>

        <Link
          to="/analyze"
          className="bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-sm transition flex items-center space-x-1.5 w-fit"
        >
          <span>Run New Analysis</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {isLoading ? (
        <div className="text-center py-16">
          <div className="w-10 h-10 border-4 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-slate-500 font-semibold">Loading past analyses...</p>
        </div>
      ) : analyses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-500 space-y-3 shadow-sm">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No Previous Analyses</h3>
          <p className="text-xs">You haven't run any resume eligibility checks yet.</p>
          <Link
            to="/analyze"
            className="inline-block bg-brand-600 text-white text-xs font-semibold px-4 py-2 rounded-xl mt-2"
          >
            Analyze First Resume
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-6">Company & Role</th>
                  <th className="py-3.5 px-6">Score</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6">Top Missing Skill</th>
                  <th className="py-3.5 px-6">Date</th>
                  <th className="py-3.5 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {analyses.map((a) => {
                  const topMissing = a.skill_matches.missing_skills[0] || 'None';
                  return (
                    <tr key={a.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-900 text-sm">{a.job_title}</div>
                        <div className="text-slate-400 font-medium">{a.company_name}</div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-extrabold text-slate-900 text-sm">{a.overall_score}%</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2.5 py-1 rounded-full border text-[11px] font-bold ${getBadge(a.match_status)}`}>
                          {a.match_status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                          {topMissing}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-slate-500">
                        {new Date(a.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Link
                          to={`/results/${a.id}`}
                          className="text-brand-600 hover:text-brand-800 font-bold inline-flex items-center space-x-1"
                        >
                          <span>View Report</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
