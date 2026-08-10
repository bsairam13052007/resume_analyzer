from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from app.database.connection import Base

class JobCertification(Base):
    __tablename__ = "job_certifications"

    id = Column(Integer, primary_key=True, index=True)
    job_role_id = Column(Integer, ForeignKey("job_roles.id", ondelete="CASCADE"), nullable=False)
    certification_name = Column(String(150), nullable=False)
    required = Column(Boolean, default=False)

    job_role = relationship("JobRole", back_populates="certifications")
