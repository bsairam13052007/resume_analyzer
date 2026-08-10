from sqlalchemy import Column, Integer, Float, ForeignKey, JSON, DateTime, String
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database.connection import Base

class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id", ondelete="CASCADE"), nullable=False)
    job_role_id = Column(Integer, ForeignKey("job_roles.id", ondelete="CASCADE"), nullable=False)
    overall_score = Column(Float, nullable=False)
    match_status = Column(String(50), nullable=False) # e.g. "Excellent Match", "Good Match", "Moderate Match", "Needs Improvement"
    score_breakdown = Column(JSON, nullable=False)
    skill_matches = Column(JSON, nullable=False) # matched, related, missing
    strengths = Column(JSON, nullable=False)
    weaknesses = Column(JSON, nullable=False)
    skill_gaps = Column(JSON, nullable=False)
    recommendations = Column(JSON, nullable=False)
    resume_improvements = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    resume = relationship("Resume", back_populates="analyses")
    job_role = relationship("JobRole", back_populates="analyses")
