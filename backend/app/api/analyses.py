from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database.connection import get_db
from app.models.analysis import Analysis
from app.schemas.analysis import AnalysisRequest, AnalysisResponse
from app.services.analysis_service import run_resume_analysis

router = APIRouter(prefix="/api/analyses", tags=["Analyses"])

@router.post("", response_model=AnalysisResponse, status_code=status.HTTP_201_CREATED)
def create_analysis(req: AnalysisRequest, db: Session = Depends(get_db)):
    analysis = run_resume_analysis(
        db=db,
        resume_id=req.resume_id,
        company_name=req.company_name,
        job_role_id=req.job_role_id,
        job_title=req.job_title
    )
    
    # Construct response
    res = AnalysisResponse(
        id=analysis.id,
        resume_id=analysis.resume_id,
        job_role_id=analysis.job_role_id,
        company_name=analysis.job_role.company.name if analysis.job_role and analysis.job_role.company else "Company",
        job_title=analysis.job_role.title if analysis.job_role else "Job Role",
        overall_score=analysis.overall_score,
        match_status=analysis.match_status,
        score_breakdown=analysis.score_breakdown,
        score_explanation=f"Scored {analysis.overall_score}% match against {analysis.job_role.company.name} {analysis.job_role.title}.",
        skill_matches=analysis.skill_matches,
        strengths=analysis.strengths,
        weaknesses=analysis.weaknesses,
        skill_gaps=analysis.skill_gaps,
        recommendations=analysis.recommendations,
        resume_improvements=analysis.resume_improvements,
        created_at=analysis.created_at
    )
    return res

@router.get("", response_model=List[AnalysisResponse])
def list_analyses(db: Session = Depends(get_db)):
    analyses = db.query(Analysis).order_by(Analysis.created_at.desc()).all()
    res = []
    for a in analyses:
        res.append(AnalysisResponse(
            id=a.id,
            resume_id=a.resume_id,
            job_role_id=a.job_role_id,
            company_name=a.job_role.company.name if a.job_role and a.job_role.company else "Company",
            job_title=a.job_role.title if a.job_role else "Job Role",
            overall_score=a.overall_score,
            match_status=a.match_status,
            score_breakdown=a.score_breakdown,
            score_explanation=f"Scored {a.overall_score}% match against {a.job_role.company.name if a.job_role and a.job_role.company else ''} {a.job_role.title if a.job_role else ''}.",
            skill_matches=a.skill_matches,
            strengths=a.strengths,
            weaknesses=a.weaknesses,
            skill_gaps=a.skill_gaps,
            recommendations=a.recommendations,
            resume_improvements=a.resume_improvements,
            created_at=a.created_at
        ))
    return res

@router.get("/{id}", response_model=AnalysisResponse)
def get_analysis(id: int, db: Session = Depends(get_db)):
    a = db.query(Analysis).filter(Analysis.id == id).first()
    if not a:
        raise HTTPException(status_code=404, detail="Analysis not found.")
    return AnalysisResponse(
        id=a.id,
        resume_id=a.resume_id,
        job_role_id=a.job_role_id,
        company_name=a.job_role.company.name if a.job_role and a.job_role.company else "Company",
        job_title=a.job_role.title if a.job_role else "Job Role",
        overall_score=a.overall_score,
        match_status=a.match_status,
        score_breakdown=a.score_breakdown,
        score_explanation=f"Scored {a.overall_score}% match against {a.job_role.company.name if a.job_role and a.job_role.company else ''} {a.job_role.title if a.job_role else ''}.",
        skill_matches=a.skill_matches,
        strengths=a.strengths,
        weaknesses=a.weaknesses,
        skill_gaps=a.skill_gaps,
        recommendations=a.recommendations,
        resume_improvements=a.resume_improvements,
        created_at=a.created_at
    )
