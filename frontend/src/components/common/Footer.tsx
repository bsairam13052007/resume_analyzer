import React from 'react';
import { Sparkles, ShieldCheck, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center space-x-2 text-white font-bold text-lg">
              <div className="bg-brand-600 text-white p-1.5 rounded-lg">
                <Sparkles className="w-4 h-4" />
              </div>
              <span>AI Resume Eligibility & Job Matching</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm">
              Empowering students and job seekers with transparent eligibility scoring, skill gap detection, and actionable career improvement paths.
            </p>
            <div className="flex items-center space-x-4 text-xs text-slate-500 pt-2">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Deterministic Scoring Engine</span>
              </span>
              <span className="flex items-center space-x-1">
                <Cpu className="w-3.5 h-3.5 text-brand-400" />
                <span>Multi-Provider AI Fallback</span>
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/analyze" className="hover:text-white transition">Analyze Resume</a></li>
              <li><a href="/jobs" className="hover:text-white transition">Explore Job Roles</a></li>
              <li><a href="/compare" className="hover:text-white transition">Compare Career Paths</a></li>
              <li><a href="/history" className="hover:text-white transition">Analysis History</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Supported Companies</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Google • Microsoft • Amazon</li>
              <li>TCS • Infosys • Wipro</li>
              <li>Accenture • IBM • Cognizant</li>
              <li className="text-xs text-slate-500 italic pt-1">*Sample generalized requirements dataset</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} AI Resume Eligibility & Job Matching System. Built for students and job seekers.
        </div>
      </div>
    </footer>
  );
};
