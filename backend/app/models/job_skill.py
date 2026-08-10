from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from app.database.connection import Base

class JobSkill(Base):
    __tablename__ = "job_skills"

    id = Column(Integer, primary_key=True, index=True)
    job_role_id = Column(Integer, ForeignKey("job_roles.id", ondelete="CASCADE"), nullable=False)
    skill_name = Column(String(100), nullable=False)
    normalized_name = Column(String(100), nullable=False, index=True)
    category = Column(String(50), nullable=True) # Technical, Language, Framework, Cloud, Tool
    importance = Column(String(20), default="High") # High, Medium, Low
    required = Column(Boolean, default=True) # True = Required, False = Preferred

    job_role = relationship("JobRole", back_populates="skills")
