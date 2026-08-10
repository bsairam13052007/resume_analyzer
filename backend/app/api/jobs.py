from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database.connection import get_db
from app.models.company import Company
from app.models.job_role import JobRole
from app.models.job_skill import JobSkill
from app.models.job_certification import JobCertification
from app.schemas.job import JobRoleSchema, CreateJobRoleRequest
from app.matching.normalizer import normalize_skill

router = APIRouter(prefix="/api/jobs", tags=["Jobs"])

@router.get("", response_model=List[JobRoleSchema])
def list_jobs(q: Optional[str] = None, company: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(JobRole)
    if company:
        comp = db.query(Company).filter(Company.name.ilike(f"%{company}%")).first()
        if comp:
            query = query.filter(JobRole.company_id == comp.id)
    if q:
        query = query.filter(JobRole.title.ilike(f"%{q}%"))

    roles = query.all()
    results = []
    for r in roles:
        s = JobRoleSchema.model_validate(r)
        s.company_name = r.company.name if r.company else "Company"
        results.append(s)
    return results

@router.get("/{id}", response_model=JobRoleSchema)
def get_job(id: int, db: Session = Depends(get_db)):
    role = db.query(JobRole).filter(JobRole.id == id).first()
    if not role:
        raise HTTPException(status_code=404, detail="Job role not found.")
    s = JobRoleSchema.model_validate(role)
    s.company_name = role.company.name if role.company else "Company"
    return s

@router.post("", response_model=JobRoleSchema, status_code=status.HTTP_201_CREATED)
def create_job_role(req: CreateJobRoleRequest, db: Session = Depends(get_db)):
    # Find or create company
    comp = db.query(Company).filter(Company.name.ilike(req.company_name)).first()
    if not comp:
        comp = Company(name=req.company_name, industry="Technology", description="Added company")
        db.add(comp)
        db.flush()

    role = JobRole(
        company_id=comp.id,
        title=req.title,
        description=req.description or f"{req.title} at {req.company_name}",
        experience_required=req.experience_required or "0-2 years",
        education_required=req.education_required or "Bachelor's Degree"
    )
    db.add(role)
    db.flush()

    for sk in req.skills:
        skill = JobSkill(
            job_role_id=role.id,
            skill_name=sk,
            normalized_name=normalize_skill(sk),
            category="Technical",
            importance="High",
            required=True
        )
        db.add(skill)

    for psk in req.preferred_skills:
        skill = JobSkill(
            job_role_id=role.id,
            skill_name=psk,
            normalized_name=normalize_skill(psk),
            category="Technical",
            importance="Medium",
            required=False
        )
        db.add(skill)

    for c in req.certifications:
        cert = JobCertification(
            job_role_id=role.id,
            certification_name=c,
            required=False
        )
        db.add(cert)

    db.commit()
    db.refresh(role)

    s = JobRoleSchema.model_validate(role)
    s.company_name = comp.name
    return s
