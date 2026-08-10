import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle2, Target, BarChart2, ShieldCheck, FileSearch, ArrowRight, Zap, Building } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const features = [
    {
      title: 'AI Resume Extraction',
      description: 'Automatically parses PDF & DOCX resumes into structured skills, experience, projects, and education.',
      icon: FileSearch,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Company & Role Matching',
      description: 'Evaluates your candidate profile specifically against company job role requirements.',
      icon: Building,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Transparent 0–100% Score',
      description: 'Calculated using a transparent weighted formula across skills, education, projects, and experience.',
      icon: BarChart2,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Skill Gap Detection',
      description: 'Classifies exact matches, related skills (e.g. PyTorch → ML), and prioritizes high-impact missing skills.',
      icon: Target,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Actionable Recommendations',
      description: 'Provides before & after resume bullet rewrites, learning paths, and project optimization tips.',
      icon: Sparkles,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Multi-Role Career Compare',
      description: 'Compare your resume against Software Engineer, Data Analyst, Cloud Engineer, and DevOps roles simultaneously.',
      icon: Zap,
      color: 'bg-rose-50 text-rose-600',
    },
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 bg-gradient-to-b from-brand-50/60 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center space-x-2 bg-brand-50 border border-brand-200/80 px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span className="text-xs font-bold text-brand-800 tracking-wide uppercase">AI-Powered Eligibility Analyzer</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
            Know Your Job Eligibility <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">Before You Apply</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Upload your resume, choose a company and job role, and get an AI-powered analysis of your skills, eligibility score, skill gaps, and career recommendations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/analyze"
              className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2 text-base"
            >
              <Sparkles className="w-5 h-5" />
              <span>Analyze My Resume</span>
            </Link>

            <Link
              to="/jobs"
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 font-bold px-8 py-4 rounded-2xl border border-slate-200 shadow-sm transition-all text-base flex items-center justify-center space-x-2"
            >
              <span>Explore Job Roles</span>
              <ArrowRight className="w-5 h-5 text-slate-400" />
            </Link>
          </div>

          {/* Trust badges */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500">
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Supports PDF & DOCX</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Company + Job Role Specific</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Deterministic Reproducible Scoring</span>
            </span>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">Comprehensive Resume Analysis Engine</h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto">
            Built specifically to help students and candidates optimize their job search before submitting applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition space-y-4"
              >
                <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center font-bold`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{f.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Workflow CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest bg-brand-500/20 px-3 py-1 rounded-full border border-brand-400/30">
              Get Started in Seconds
            </span>
            <h2 className="text-3xl font-extrabold text-white">Ready to test your job eligibility?</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Upload your resume now to instantly receive matched skills, missing technical gaps, component breakdown charts, and resume bullet point rewrites.
            </p>
          </div>

          <Link
            to="/analyze"
            className="bg-brand-600 hover:bg-brand-500 text-white text-base font-bold px-8 py-4 rounded-2xl shadow-lg transition-all flex items-center space-x-2 flex-shrink-0"
          >
            <Sparkles className="w-5 h-5" />
            <span>Start Free Analysis</span>
          </Link>
        </div>
      </section>
    </div>
  );
};
