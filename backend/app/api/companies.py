from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database.connection import get_db
from app.models.company import Company
from app.models.job_role import JobRole
from app.schemas.job import CompanySchema, JobRoleSchema

router = APIRouter(prefix="/api/companies", tags=["Companies"])

@router.get("", response_model=List[CompanySchema])
def list_companies(db: Session = Depends(get_db)):
    companies = db.query(Company).all()
    return companies

@router.get("/{id}", response_model=CompanySchema)
def get_company(id: int, db: Session = Depends(get_db)):
    company = db.query(Company).filter(Company.id == id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found.")
    return company

@router.get("/{id}/jobs", response_model=List[JobRoleSchema])
def get_company_jobs(id: int, db: Session = Depends(get_db)):
    company = db.query(Company).filter(Company.id == id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found.")
    
    roles = db.query(JobRole).filter(JobRole.company_id == id).all()
    res = []
    for r in roles:
        role_schema = JobRoleSchema.model_validate(r)
        role_schema.company_name = company.name
        res.append(role_schema)
    return res
