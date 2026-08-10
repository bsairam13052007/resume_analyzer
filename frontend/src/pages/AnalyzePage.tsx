import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { Company, JobRole } from '../types';
import { ResumeUploader } from '../components/upload/ResumeUploader';
import { ProgressOverlay } from '../components/upload/ProgressOverlay';
import { Sparkles, Building2, Briefcase, FileText, AlertCircle, Info } from 'lucide-react';

export const AnalyzePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<number | '' | 'custom'>('');
  const [customCompanyName, setCustomCompanyName] = useState('');

  const [companyJobs, setCompanyJobs] = useState<JobRole[]>([]);
  const [selectedJobId, setSelectedJobId] = useState<number | '' | 'custom'>('');
  const [customJobTitle, setCustomJobTitle] = useState('');

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const fetchedCompanies = await api.getCompanies();
      setCompanies(fetchedCompanies);

      const preCompany = searchParams.get('company');
      const preRole = searchParams.get('role');

      if (preCompany) {
        const foundComp = fetchedCompanies.find((c) => c.name.toLowerCase() === preCompany.toLowerCase());
        if (foundComp) {
          setSelectedCompanyId(foundComp.id);
          const jobs = await api.getCompanyJobs(foundComp.id);
          setCompanyJobs(jobs);
          if (preRole) {
            const foundJob = jobs.find((j) => j.title.toLowerCase() === preRole.toLowerCase());
            if (foundJob) setSelectedJobId(foundJob.id);
          }
        } else {
          setCustomCompanyName(preCompany);
          if (preRole) setCustomJobTitle(preRole);
        }
      }
    } catch (err) {
      console.error('Failed to load companies:', err);
    }
  };

  const handleCompanyChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val === 'custom') {
      setSelectedCompanyId('custom');
      setCompanyJobs([]);
      setSelectedJobId('custom');
    } else if (val === '') {
      setSelectedCompanyId('');
      setCompanyJobs([]);
      setSelectedJobId('');
    } else {
      const compId = Number(val);
      setSelectedCompanyId(compId);
      setSelectedJobId('');
      try {
        const jobs = await api.getCompanyJobs(compId);
        setCompanyJobs(jobs);
      } catch (err) {
        console.error('Failed to load jobs:', err);
      }
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedFile) {
      setError('Please upload a PDF or DOCX resume.');
      return;
    }

    let compName = '';
    let roleId: number | undefined = undefined;
    let titleStr = '';

    if (selectedCompanyId === 'custom') {
      if (!customCompanyName.trim()) {
        setError('Please enter a company name.');
        return;
      }
      compName = customCompanyName.trim();
    } else if (selectedCompanyId !== '') {
      const c = companies.find((comp) => comp.id === selectedCompanyId);
      if (c) compName = c.name;
    } else {
      compName = 'Target Company';
    }

    if (selectedJobId === 'custom') {
      if (!customJobTitle.trim()) {
        setError('Please enter a job role title.');
        return;
      }
      titleStr = customJobTitle.trim();
    } else if (selectedJobId !== '') {
      roleId = Number(selectedJobId);
      const j = companyJobs.find((job) => job.id === roleId);
      if (j) titleStr = j.title;
    } else {
      titleStr = 'Software Developer';
    }

    try {
      setIsLoading(true);

      // Step 1: Upload Resume
      const uploadedResume = await api.uploadResume(selectedFile);

      // Step 2: Trigger Analysis
      const analysisResult = await api.analyzeResume({
        resume_id: uploadedResume.id,
        company_name: compName,
        job_role_id: roleId,
        job_title: titleStr,
      });

      setIsLoading(false);
      navigate(`/results/${analysisResult.id}`);
    } catch (err: any) {
      setIsLoading(false);
      const msg = err.response?.data?.detail || err.message || 'Failed to analyze resume. Please try again.';
      setError(msg);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <ProgressOverlay isLoading={isLoading} />

      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-brand-50 text-brand-700 px-3.5 py-1 rounded-full text-xs font-bold border border-brand-200">
          <Sparkles className="w-4 h-4 text-brand-600" />
          <span>AI Eligibility Analyzer</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Analyze Your Resume
        </h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto">
          Upload your resume and select a target company + job role to receive an instant eligibility breakdown.
        </p>
      </div>

      <form onSubmit={handleAnalyze} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg space-y-8">
        {/* Step 1: Upload Resume */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-slate-900 font-bold text-base">
            <div className="bg-brand-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold">
              1
            </div>
            <span>Upload Your Resume</span>
          </div>
          <ResumeUploader
            onFileSelect={(file) => {
              setSelectedFile(file);
              setError(null);
            }}
            selectedFile={selectedFile}
            onClearFile={() => setSelectedFile(null)}
          />
        </div>

        <div className="border-t border-slate-100 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Step 2: Select Company */}
          <div className="space-y-3">
            <label className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
              <div className="bg-brand-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-extrabold">
                2
              </div>
              <span>Select Target Company</span>
            </label>

            <select
              value={selectedCompanyId}
              onChange={handleCompanyChange}
              className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm font-medium rounded-xl p-3 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition"
            >
              <option value="">-- Choose Company --</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.industry || 'Tech'})
                </option>
              ))}
              <option value="custom">+ Enter Custom Company Name</option>
            </select>

            {selectedCompanyId === 'custom' && (
              <input
                type="text"
                placeholder="Enter Company Name (e.g. Meta, Stripe)"
                value={customCompanyName}
                onChange={(e) => setCustomCompanyName(e.target.value)}
                className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-xl p-3 focus:ring-2 focus:ring-brand-500 transition mt-2"
              />
            )}
          </div>

          {/* Step 3: Select Job Role */}
          <div className="space-y-3">
            <label className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
              <div className="bg-brand-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-extrabold">
                3
              </div>
              <span>Select Job Role</span>
            </label>

            <select
              value={selectedJobId}
              onChange={(e) => {
                const v = e.target.value;
                if (v === 'custom') setSelectedJobId('custom');
                else if (v === '') setSelectedJobId('');
                else setSelectedJobId(Number(v));
              }}
              className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm font-medium rounded-xl p-3 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition"
            >
              <option value="">-- Choose Job Role --</option>
              {companyJobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title} ({j.experience_required || '0-2 yrs'})
                </option>
              ))}
              <option value="custom">+ Enter Custom Job Role Title</option>
            </select>

            {(selectedJobId === 'custom' || selectedCompanyId === 'custom') && (
              <input
                type="text"
                placeholder="Enter Job Role (e.g. Software Engineer, Data Analyst)"
                value={customJobTitle}
                onChange={(e) => setCustomJobTitle(e.target.value)}
                className="w-full bg-white border border-slate-300 text-slate-900 text-sm rounded-xl p-3 focus:ring-2 focus:ring-brand-500 transition mt-2"
              />
            )}
          </div>
        </div>

        {error && (
          <div className="flex items-center space-x-2 text-rose-700 bg-rose-50 border border-rose-200 p-4 rounded-xl text-xs font-semibold">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-xs text-slate-500 flex items-start space-x-2">
          <Info className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
          <span>
            Requirements are loaded based on selected Company + Job Role. Standard sample datasets are labeled as estimated/generalized requirements.
          </span>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2 text-base"
        >
          <Sparkles className="w-5 h-5" />
          <span>Analyze Resume</span>
        </button>
      </form>
    </div>
  );
};
