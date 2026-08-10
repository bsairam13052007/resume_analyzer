import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { AnalysisResponse } from '../types';
import { GaugeChart } from '../components/common/GaugeChart';
import { ScoreBreakdown } from '../components/results/ScoreBreakdown';
import { SkillMatrix } from '../components/results/SkillMatrix';
import { SkillGapList } from '../components/results/SkillGapList';
import { ResumeOptimizer } from '../components/results/ResumeOptimizer';
import { Building2, Briefcase, Sparkles, CheckCircle2, AlertCircle, ArrowLeft, BarChart3, Info } from 'lucide-react';

export const ResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchAnalysis(Number(id));
    }
  }, [id]);

  const fetchAnalysis = async (analysisId: number) => {
    try {
      setIsLoading(true);
      const res = await api.getAnalysisById(analysisId);
      setAnalysis(res);
      setIsLoading(false);
    } catch (err: any) {
      console.error('Failed to load analysis:', err);
      setError('Analysis report not found.');
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 border-4 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm font-semibold text-slate-600">Loading analysis dashboard...</p>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="bg-rose-50 border border-rose-200 p-6 rounded-3xl text-rose-800 space-y-2">
          <AlertCircle className="w-8 h-8 text-rose-600 mx-auto" />
          <h3 className="text-lg font-bold">Report Not Found</h3>
          <p className="text-xs text-rose-700">{error || 'Unable to retrieve analysis details.'}</p>
        </div>
        <Link to="/analyze" className="inline-flex items-center space-x-2 text-brand-600 font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Analyze Resume</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full w-fit mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>{analysis.company_name}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{analysis.job_title}</h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Analysis generated on {new Date(analysis.created_at).toLocaleDateString()} • Candidate Profile Analysis
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to={`/compare?resume_id=${analysis.resume_id}`}
            className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs px-4 py-2.5 rounded-xl shadow-xs transition flex items-center space-x-1.5"
          >
            <BarChart3 className="w-4 h-4 text-brand-600" />
            <span>Compare Other Roles</span>
          </Link>

          <Link
            to="/analyze"
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-sm transition flex items-center space-x-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Analyze Another Role</span>
          </Link>
        </div>
      </div>

      {/* Top Results Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {/* Eligibility Circular Score Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md flex flex-col items-center justify-center text-center space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Overall Eligibility</h3>
          <GaugeChart score={analysis.overall_score} matchStatus={analysis.match_status} size={180} />
          
          <div className="w-full bg-slate-50 border border-slate-100 p-3 rounded-2xl text-xs text-slate-600 font-medium leading-relaxed">
            {analysis.score_explanation}
          </div>
        </div>

        {/* Component Score Breakdown Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md lg:col-span-2 flex flex-col justify-between">
          <ScoreBreakdown scores={analysis.score_breakdown} />
        </div>
      </div>

      {/* Transparent Score Explanation Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-4 sm:p-5 shadow-sm flex items-start space-x-3">
        <Info className="w-5 h-5 text-brand-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <span className="font-bold text-white block">Transparent Score Methodology</span>
          <p>
            This score is deterministically calculated: Skills (45%), Education (15%), Experience (15%), Projects (10%), Certifications (10%), Other (5%). Required skills carry 1.5x weight of preferred skills.
          </p>
        </div>
      </div>

      {/* Skill Match Breakdown */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Skill Alignment Matrix</h2>
        <SkillMatrix details={analysis.skill_matches} />
      </div>

      {/* Strengths & Weaknesses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2 text-emerald-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Key Candidate Strengths</span>
          </h3>
          <ul className="space-y-2">
            {analysis.strengths.map((str, idx) => (
              <li key={idx} className="text-xs text-slate-700 flex items-start space-x-2 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/60">
                <span className="text-emerald-600 font-bold">•</span>
                <span className="font-medium">{str}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2 text-amber-800">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            <span>Profile Weaknesses & Limitations</span>
          </h3>
          <ul className="space-y-2">
            {analysis.weaknesses.map((wk, idx) => (
              <li key={idx} className="text-xs text-slate-700 flex items-start space-x-2 bg-amber-50/50 p-2.5 rounded-xl border border-amber-100/60">
                <span className="text-amber-600 font-bold">•</span>
                <span className="font-medium">{wk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Skill Gap Action Plan */}
      <SkillGapList skillGaps={analysis.skill_gaps} />

      {/* Resume Optimizer / Improve Your Resume */}
      <ResumeOptimizer improvements={analysis.resume_improvements} recommendations={analysis.recommendations} />
    </div>
  );
};
