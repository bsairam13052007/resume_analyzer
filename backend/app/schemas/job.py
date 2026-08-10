from pydantic import BaseModel
from typing import List, Optional

class JobSkillSchema(BaseModel):
    id: int
    skill_name: str
    normalized_name: str
    category: Optional[str] = "General"
    importance: Optional[str] = "High"
    required: bool = True

    class Config:
        from_attributes = True

class JobCertificationSchema(BaseModel):
    id: int
    certification_name: str
    required: bool = False

    class Config:
        from_attributes = True

class JobRoleSchema(BaseModel):
    id: int
    company_id: int
    company_name: Optional[str] = None
    title: str
    description: Optional[str] = None
    experience_required: Optional[str] = None
    education_required: Optional[str] = None
    skills: List[JobSkillSchema] = []
    certifications: List[JobCertificationSchema] = []

    class Config:
        from_attributes = True

class CompanySchema(BaseModel):
    id: int
    name: str
    website: Optional[str] = None
    industry: Optional[str] = None
    description: Optional[str] = None
    job_roles: List[JobRoleSchema] = []

    class Config:
        from_attributes = True

class CreateJobRoleRequest(BaseModel):
    company_name: str
    title: str
    description: Optional[str] = None
    experience_required: Optional[str] = None
    education_required: Optional[str] = None
    skills: List[str] = []
    preferred_skills: List[str] = []
    certifications: List[str] = []
