import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { JobRole } from '../types';
import { JobCard } from '../components/jobs/JobCard';
import { JobRequirementModal } from '../components/jobs/JobRequirementModal';
import { Search, Filter, Briefcase, Building2, AlertCircle } from 'lucide-react';

export const JobSearchPage: React.FC = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState<JobRole[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('');
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState('');
  
  const [selectedJob, setSelectedJob] = useState<JobRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setIsLoading(true);
      const data = await api.getJobs();
      setJobs(data);
      setIsLoading(false);
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
      setIsLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.company_name && job.company_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (job.description && job.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCompany = selectedCompanyFilter
      ? job.company_name?.toLowerCase() === selectedCompanyFilter.toLowerCase()
      : true;

    const matchesTech = selectedTech
      ? job.skills.some((s) => s.skill_name.toLowerCase().includes(selectedTech.toLowerCase()))
      : true;

    return matchesSearch && matchesCompany && matchesTech;
  });

  const handleCheckEligibility = (job: JobRole) => {
    navigate(`/analyze?company=${encodeURIComponent(job.company_name || '')}&role=${encodeURIComponent(job.title)}`);
  };

  const allTechs = Array.from(
    new Set(jobs.flatMap((j) => j.skills.map((s) => s.skill_name)))
  ).sort();

  const allCompanies = Array.from(
    new Set(jobs.map((j) => j.company_name).filter(Boolean))
  ).sort();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <JobRequirementModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        onCheckEligibility={handleCheckEligibility}
      />

      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Explore Job Requirements</h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto">
          Browse target company requirements, required skill sets, and compare your resume against open roles.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search role title, company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-brand-500 transition"
            />
          </div>

          <div>
            <select
              value={selectedCompanyFilter}
              onChange={(e) => setSelectedCompanyFilter(e.target.value)}
              className="w-full py-2.5 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-brand-500 transition"
            >
              <option value="">All Companies</option>
              {allCompanies.map((comp) => (
                <option key={comp} value={comp}>
                  {comp}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="w-full py-2.5 px-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-brand-500 transition"
            >
              <option value="">All Technologies / Skills</option>
              {allTechs.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Jobs Grid */}
      {isLoading ? (
        <div className="text-center py-16">
          <div className="w-10 h-10 border-4 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-slate-500 font-semibold">Loading job requirement database...</p>
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-12 text-center text-slate-500 space-y-2">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No Job Roles Found</h3>
          <p className="text-xs">Try clearing search filters or search a different keyword.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onSelect={(j) => setSelectedJob(j)}
              onCheckEligibility={handleCheckEligibility}
            />
          ))}
        </div>
      )}
    </div>
  );
};
