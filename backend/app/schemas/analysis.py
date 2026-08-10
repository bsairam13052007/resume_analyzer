from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class RelatedSkillMatch(BaseModel):
    candidate_skill: str
    required_skill: str
    explanation: str

class SkillMatchDetails(BaseModel):
    matched_skills: List[str] = []
    related_skills: List[RelatedSkillMatch] = []
    missing_skills: List[str] = []

class ComponentScores(BaseModel):
    skills_score: float
    education_score: float
    experience_score: float
    project_score: float
    certification_score: float
    other_score: float

class SkillGapItem(BaseModel):
    skill: str
    priority: str # High, Medium, Low
    why_it_matters: str
    what_to_learn: str
    suggested_path: str

class ResumeImprovementItem(BaseModel):
    section: str
    current_issue: str
    suggested_rewrite: str

class AnalysisRequest(BaseModel):
    resume_id: int
    company_name: Optional[str] = None
    job_role_id: Optional[int] = None
    job_title: Optional[str] = None

class AnalysisResponse(BaseModel):
    id: int
    resume_id: int
    job_role_id: int
    company_name: str
    job_title: str
    overall_score: float
    match_status: str
    score_breakdown: ComponentScores
    score_explanation: str
    skill_matches: SkillMatchDetails
    strengths: List[str]
    weaknesses: List[str]
    skill_gaps: List[SkillGapItem]
    recommendations: List[str]
    resume_improvements: List[ResumeImprovementItem]
    created_at: datetime

    class Config:
        from_attributes = True
