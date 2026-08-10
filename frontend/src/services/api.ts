import axios from 'axios';
import {
  ResumeResponse,
  Company,
  JobRole,
  AnalysisResponse,
  ComparisonResponse,
} from '../types';

const API_BASE = '/api';

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  uploadResume: async (file: File): Promise<ResumeResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await client.post<ResumeResponse>('/resumes/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  },

  getResume: async (id: number): Promise<ResumeResponse> => {
    const res = await client.get<ResumeResponse>(`/resumes/${id}`);
    return res.data;
  },

  getCompanies: async (): Promise<Company[]> => {
    const res = await client.get<Company[]>('/companies');
    return res.data;
  },

  getCompanyJobs: async (companyId: number): Promise<JobRole[]> => {
    const res = await client.get<JobRole[]>(`/companies/${companyId}/jobs`);
    return res.data;
  },

  getJobs: async (query?: string, company?: string): Promise<JobRole[]> => {
    const params: Record<string, string> = {};
    if (query) params.q = query;
    if (company) params.company = company;
    const res = await client.get<JobRole[]>('/jobs', { params });
    return res.data;
  },

  getJobById: async (id: number): Promise<JobRole> => {
    const res = await client.get<JobRole>(`/jobs/${id}`);
    return res.data;
  },

  analyzeResume: async (payload: {
    resume_id: number;
    company_name?: string;
    job_role_id?: number;
    job_title?: string;
  }): Promise<AnalysisResponse> => {
    const res = await client.post<AnalysisResponse>('/analyses', payload);
    return res.data;
  },

  getAnalyses: async (): Promise<AnalysisResponse[]> => {
    const res = await client.get<AnalysisResponse[]>('/analyses');
    return res.data;
  },

  getAnalysisById: async (id: number): Promise<AnalysisResponse> => {
    const res = await client.get<AnalysisResponse>(`/analyses/${id}`);
    return res.data;
  },

  compareJobRoles: async (
    resumeId: number,
    jobRoleIds?: number[]
  ): Promise<ComparisonResponse> => {
    const res = await client.post<ComparisonResponse>('/compare', {
      resume_id: resumeId,
      job_role_ids: jobRoleIds,
    });
    return res.data;
  },
};
