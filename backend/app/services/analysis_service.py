import logging
from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.resume import Resume
from app.models.company import Company
from app.models.job_role import JobRole
from app.models.job_skill import JobSkill
from app.models.analysis import Analysis
from app.schemas.analysis import AnalysisResponse, ComponentScores, SkillMatchDetails
from app.matching.engine import match_skills
from app.matching.scoring import calculate_eligibility_score
from app.ai.factory import get_ai_provider
from app.ai.rule_based_provider import RuleBasedFallbackProvider

logger = logging.getLogger(__name__)

def run_resume_analysis(
    db: Session,
    resume_id: int,
    company_name: str = None,
    job_role_id: int = None,
    job_title: str = None
) -> Analysis:
    
    # 1. Fetch Resume
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail=f"Resume with id {resume_id} not found.")

    # 2. Resolve Job Role
    job_role = None
    if job_role_id:
        job_role = db.query(JobRole).filter(JobRole.id == job_role_id).first()

    if not job_role and company_name and job_title:
        # Search DB by company name & title
        company = db.query(Company).filter(Company.name.ilike(company_name)).first()
        if company:
            job_role = db.query(JobRole).filter(
                JobRole.company_id == company.id,
                JobRole.title.ilike(job_title)
            ).first()

    # Fallback to first available role if not found
    if not job_role:
        job_role = db.query(JobRole).first()
        if not job_role:
            raise HTTPException(status_code=400, detail="No job roles available in database.")

    # 3. Gather Requirements Data
    required_skills_db = db.query(JobSkill).filter(JobSkill.job_role_id == job_role.id).all()
    skills_data = [
        {
            "skill_name": sk.skill_name,
            "normalized_name": sk.normalized_name,
            "category": sk.category,
            "importance": sk.importance,
            "required": sk.required
        }
        for sk in required_skills_db
    ]

    certs_data = [
        {"certification_name": c.certification_name, "required": c.required}
        for c in job_role.certifications
    ]

    parsed_data = resume.parsed_data or {}
    cand_skills = parsed_data.get("skills", [])
    cand_edu = parsed_data.get("education", [])
    cand_exp_years = float(parsed_data.get("years_of_experience", 0.0))
    cand_projects = parsed_data.get("projects", [])
    cand_certs = parsed_data.get("certifications", [])

    # 4. Perform Matching Engine Classification
    skill_matches = match_skills(cand_skills, skills_data)

    # 5. Calculate Deterministic Score & Breakdown
    overall_score, component_scores, match_status, score_explanation = calculate_eligibility_score(
        skill_matches=skill_matches,
        required_job_skills=skills_data,
        candidate_education=cand_edu,
        job_education_req=job_role.education_required or "Bachelor's",
        candidate_experience_years=cand_exp_years,
        job_experience_req=job_role.experience_required or "0-2 years",
        candidate_projects=cand_projects,
        candidate_certifications=cand_certs,
        job_certifications=certs_data
    )

    # 6. Run Qualitative AI / Rule-Based Analysis
    provider = get_ai_provider()
    try:
        qualitative = provider.analyze_resume_eligibility(
            candidate_data=parsed_data,
            job_role_data={
                "company_name": job_role.company.name,
                "title": job_role.title,
                "description": job_role.description,
                "required_experience": job_role.experience_required,
                "required_education": job_role.education_required
            },
            skill_matches=skill_matches,
            overall_score=overall_score
        )
    except Exception as e:
        logger.warning(f"AI provider failed ({e}), using rule-based fallback.")
        fallback = RuleBasedFallbackProvider()
        qualitative = fallback.analyze_resume_eligibility(
            candidate_data=parsed_data,
            job_role_data={
                "company_name": job_role.company.name,
                "title": job_role.title
            },
            skill_matches=skill_matches,
            overall_score=overall_score
        )

    # 7. Persist Analysis Record
    analysis = Analysis(
        resume_id=resume.id,
        job_role_id=job_role.id,
        overall_score=overall_score,
        match_status=match_status,
        score_breakdown=component_scores.model_dump(),
        skill_matches=skill_matches.model_dump(),
        strengths=qualitative.strengths,
        weaknesses=qualitative.weaknesses,
        skill_gaps=[sg.model_dump() for sg in qualitative.skill_gaps],
        recommendations=qualitative.recommendations,
        resume_improvements=[ri.model_dump() for ri in qualitative.resume_improvements]
    )
    db.add(analysis)
    db.commit()
    db.refresh(analysis)

    return analysis
