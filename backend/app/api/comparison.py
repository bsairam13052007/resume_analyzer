from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database.connection import get_db
from app.models.job_role import JobRole
from app.schemas.comparison import ComparisonRequest, ComparisonResponse, ComparisonItem
from app.services.analysis_service import run_resume_analysis

router = APIRouter(prefix="/api/compare", tags=["Comparison"])

@router.post("", response_model=ComparisonResponse)
def compare_job_roles(req: ComparisonRequest, db: Session = Depends(get_db)):
    if not req.job_role_ids:
        # Default to top 4 job roles if none provided
        roles = db.query(JobRole).limit(4).all()
        target_role_ids = [r.id for r in roles]
    else:
        target_role_ids = req.job_role_ids

    items: List[ComparisonItem] = []
    for role_id in target_role_ids:
        try:
            analysis = run_resume_analysis(
                db=db,
                resume_id=req.resume_id,
                job_role_id=role_id
            )
            missing = analysis.skill_matches.get("missing_skills", [])
            items.append(ComparisonItem(
                job_role_id=role_id,
                company_name=analysis.job_role.company.name if analysis.job_role and analysis.job_role.company else "Company",
                job_title=analysis.job_role.title if analysis.job_role else "Job Role",
                overall_score=analysis.overall_score,
                match_status=analysis.match_status,
                top_missing_skills=missing[:3]
            ))
        except Exception as e:
            continue

    return ComparisonResponse(resume_id=req.resume_id, comparisons=items)
