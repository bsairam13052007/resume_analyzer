from typing import Dict, Any, List
from app.schemas.analysis import ComponentScores, SkillMatchDetails

def calculate_eligibility_score(
    skill_matches: SkillMatchDetails,
    required_job_skills: List[Dict[str, Any]],
    candidate_education: List[Dict[str, Any]],
    job_education_req: str,
    candidate_experience_years: float,
    job_experience_req: str,
    candidate_projects: List[Dict[str, Any]],
    candidate_certifications: List[str],
    job_certifications: List[Dict[str, Any]]
) -> tuple[float, ComponentScores, str, str]:
    
    # 1. Skills Score (45%)
    total_skill_weight = 0.0
    earned_skill_points = 0.0

    exact_matched_norm = {s.lower() for s in skill_matches.matched_skills}
    related_matched_reqs = {r.required_skill.lower() for r in skill_matches.related_skills}

    for sk in required_job_skills:
        name = sk.get("skill_name", "").lower()
        is_required = sk.get("required", True)
        weight = 1.5 if is_required else 1.0
        total_skill_weight += weight

        if name in exact_matched_norm:
            earned_skill_points += 1.0 * weight
        elif name in related_matched_reqs:
            earned_skill_points += 0.7 * weight  # 70% partial points for related skills

    skills_pct = (earned_skill_points / total_skill_weight * 100.0) if total_skill_weight > 0 else 75.0

    # 2. Education Score (15%)
    edu_pct = 80.0
    if candidate_education:
        degrees = " ".join([str(e.get("degree", "")).lower() for e in candidate_education])
        if any(d in degrees for d in ["b.e", "b.tech", "btech", "computer science", "master", "mca"]):
            edu_pct = 100.0
        elif "bachelor" in degrees or "degree" in degrees:
            edu_pct = 90.0

    # 3. Experience Score (15%)
    exp_pct = 70.0
    req_exp_val = 1.0
    if "0-2" in job_experience_req or "0-3" in job_experience_req:
        req_exp_val = 1.0
    elif "3+" in job_experience_req or "1-3" in job_experience_req:
        req_exp_val = 2.0

    if candidate_experience_years >= req_exp_val:
        exp_pct = 100.0
    elif candidate_experience_years > 0:
        exp_pct = 80.0
    else:
        exp_pct = 65.0  # Entry level / projects baseline

    # 4. Projects Score (10%)
    proj_pct = 70.0
    if candidate_projects:
        proj_count = len(candidate_projects)
        if proj_count >= 2:
            proj_pct = 95.0
        elif proj_count == 1:
            proj_pct = 85.0

    # 5. Certification Score (10%)
    cert_pct = 70.0
    if job_certifications:
        job_cert_names = [c.get("certification_name", "").lower() for c in job_certifications]
        cand_cert_names = [c.lower() for c in candidate_certifications]

        matches = sum(1 for jc in job_cert_names if any(jc in cc or cc in jc for cc in cand_cert_names))
        if matches >= 1:
            cert_pct = 100.0
        elif candidate_certifications:
            cert_pct = 85.0
        else:
            cert_pct = 60.0
    else:
        cert_pct = 85.0 if candidate_certifications else 75.0

    # 6. Other Requirements Score (5%)
    other_pct = 90.0

    # Calculate overall weighted sum
    overall_score = round(
        (skills_pct * 0.45) +
        (edu_pct * 0.15) +
        (exp_pct * 0.15) +
        (proj_pct * 0.10) +
        (cert_pct * 0.10) +
        (other_pct * 0.05),
        1
    )

    component_scores = ComponentScores(
        skills_score=round(skills_pct, 1),
        education_score=round(edu_pct, 1),
        experience_score=round(exp_pct, 1),
        project_score=round(proj_pct, 1),
        certification_score=round(cert_pct, 1),
        other_score=round(other_pct, 1)
    )

    if overall_score >= 85:
        match_status = "Excellent Match"
    elif overall_score >= 70:
        match_status = "Good Match"
    elif overall_score >= 55:
        match_status = "Moderate Match"
    else:
        match_status = "Needs Improvement"

    explanation = (
        f"You scored {overall_score}% ({match_status}). "
        f"Technical skills accounted for 45% of your score (matched {len(skill_matches.matched_skills)} exact skills and {len(skill_matches.related_skills)} related technologies). "
        f"Education requirement match is {edu_pct}%, Experience match is {exp_pct}%, Project relevance is {proj_pct}%, and Certification match is {cert_pct}%."
    )

    return overall_score, component_scores, match_status, explanation
