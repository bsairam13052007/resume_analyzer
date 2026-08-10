from pydantic import BaseModel
from typing import List

class ComparisonItem(BaseModel):
    job_role_id: int
    company_name: str
    job_title: str
    overall_score: float
    match_status: str
    top_missing_skills: List[str]

class ComparisonRequest(BaseModel):
    resume_id: int
    job_role_ids: List[int]

class ComparisonResponse(BaseModel):
    resume_id: int
    comparisons: List[ComparisonItem]
