from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database.connection import Base

class JobRole(Base):
    __tablename__ = "job_roles"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(100), nullable=False, index=True)
    description = Column(Text, nullable=True)
    experience_required = Column(String(100), nullable=True) # e.g. "0-2 years", "3+ years"
    education_required = Column(String(100), nullable=True)  # e.g. "Bachelor's in CS or related"
    created_at = Column(DateTime, default=datetime.utcnow)

    company = relationship("Company", back_populates="job_roles")
    skills = relationship("JobSkill", back_populates="job_role", cascade="all, delete-orphan")
    certifications = relationship("JobCertification", back_populates="job_role", cascade="all, delete-orphan")
    analyses = relationship("Analysis", back_populates="job_role")
