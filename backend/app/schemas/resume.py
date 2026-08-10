from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict, Any

class EducationItem(BaseModel):
    degree: Optional[str] = "Bachelor's"
    institution: Optional[str] = "University"
    year: Optional[str] = None
    field_of_study: Optional[str] = None

class ProjectItem(BaseModel):
    name: str
    description: Optional[str] = ""
    technologies: List[str] = []

class ExperienceItem(BaseModel):
    title: Optional[str] = ""
    company: Optional[str] = ""
    duration: Optional[str] = ""
    description: Optional[str] = ""

class ParsedResumeData(BaseModel):
    name: str = "Candidate"
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    education: List[EducationItem] = []
    skills: List[str] = []
    programming_languages: List[str] = []
    frameworks: List[str] = []
    databases: List[str] = []
    cloud_technologies: List[str] = []
    tools: List[str] = []
    certifications: List[str] = []
    projects: List[ProjectItem] = []
    experience: List[ExperienceItem] = []
    achievements: List[str] = []
    years_of_experience: float = 0.0

class ResumeResponse(BaseModel):
    id: int
    filename: str
    candidate_name: str
    email: Optional[str]
    phone: Optional[str]
    parsed_data: ParsedResumeData

    class Config:
        from_attributes = True
