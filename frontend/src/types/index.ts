export interface EducationItem {
  degree?: string;
  institution?: string;
  year?: string;
  field_of_study?: string;
}

export interface ProjectItem {
  name: string;
  description?: string;
  technologies: string[];
}

export interface ExperienceItem {
  title?: string;
  company?: string;
  duration?: string;
  description?: string;
}

export interface ParsedResumeData {
  name: string;
  email?: string;
  phone?: string;
  location?: string;
  education: EducationItem[];
  skills: string[];
  programming_languages: string[];
  frameworks: string[];
  databases: string[];
  cloud_technologies: string[];
  tools: string[];
  certifications: string[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  achievements: string[];
  years_of_experience: number;
}

export interface ResumeResponse {
  id: number;
  filename: string;
  candidate_name: string;
  email?: string;
  phone?: string;
  parsed_data: ParsedResumeData;
}

export interface JobSkill {
  id: number;
  skill_name: string;
  normalized_name: string;
  category?: string;
  importance?: string;
  required: boolean;
}

export interface JobCertification {
  id: number;
  certification_name: string;
  required: boolean;
}

export interface JobRole {
  id: number;
  company_id: number;
  company_name?: string;
  title: string;
  description?: string;
  experience_required?: string;
  education_required?: string;
  skills: JobSkill[];
  certifications: JobCertification[];
}

export interface Company {
  id: number;
  name: string;
  website?: string;
  industry?: string;
  description?: string;
  job_roles: JobRole[];
}

export interface ComponentScores {
  skills_score: number;
  education_score: number;
  experience_score: number;
  project_score: number;
  certification_score: number;
  other_score: number;
}

export interface RelatedSkillMatch {
  candidate_skill: string;
  required_skill: string;
  explanation: string;
}

export interface SkillMatchDetails {
  matched_skills: string[];
  related_skills: RelatedSkillMatch[];
  missing_skills: string[];
}

export interface SkillGapItem {
  skill: string;
  priority: 'High' | 'Medium' | 'Low';
  why_it_matters: string;
  what_to_learn: string;
  suggested_path: string;
}

export interface ResumeImprovementItem {
  section: string;
  current_issue: string;
  suggested_rewrite: string;
}

export interface AnalysisResponse {
  id: number;
  resume_id: number;
  job_role_id: number;
  company_name: string;
  job_title: string;
  overall_score: number;
  match_status: string;
  score_breakdown: ComponentScores;
  score_explanation: string;
  skill_matches: SkillMatchDetails;
  strengths: string[];
  weaknesses: string[];
  skill_gaps: SkillGapItem[];
  recommendations: string[];
  resume_improvements: ResumeImprovementItem[];
  created_at: string;
}

export interface ComparisonItem {
  job_role_id: number;
  company_name: string;
  job_title: string;
  overall_score: number;
  match_status: string;
  top_missing_skills: string[];
}

export interface ComparisonResponse {
  resume_id: number;
  comparisons: ComparisonItem[];
}
