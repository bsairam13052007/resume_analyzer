from abc import ABC, abstractmethod
from typing import Dict, Any, List
from pydantic import BaseModel
from app.schemas.analysis import SkillGapItem, ResumeImprovementItem, SkillMatchDetails

class QualitativeAnalysisResult(BaseModel):
    strengths: List[str]
    weaknesses: List[str]
    skill_gaps: List[SkillGapItem]
    recommendations: List[str]
    resume_improvements: List[ResumeImprovementItem]
    summary: str

class AIProvider(ABC):
    @abstractmethod
    def analyze_resume_eligibility(
        self,
        candidate_data: Dict[str, Any],
        job_role_data: Dict[str, Any],
        skill_matches: SkillMatchDetails,
        overall_score: float
    ) -> QualitativeAnalysisResult:
        pass
