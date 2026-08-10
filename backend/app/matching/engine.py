from typing import List, Dict, Any
from app.matching.normalizer import normalize_skill, are_skills_related
from app.schemas.analysis import SkillMatchDetails, RelatedSkillMatch

def match_skills(candidate_skills: List[str], required_job_skills: List[Dict[str, Any]]) -> SkillMatchDetails:
    normalized_candidate = {normalize_skill(s): s for s in candidate_skills}
    
    matched_skills = []
    related_matches: List[RelatedSkillMatch] = []
    missing_skills = []

    matched_req_skills = set()

    # Pass 1: Exact matches
    for req_item in required_job_skills:
        req_name = req_item.get("skill_name", "")
        norm_req = normalize_skill(req_name)

        if norm_req in normalized_candidate:
            matched_skills.append(req_name)
            matched_req_skills.add(norm_req)

    # Pass 2: Related matches for un-matched required skills
    for req_item in required_job_skills:
        req_name = req_item.get("skill_name", "")
        norm_req = normalize_skill(req_name)

        if norm_req in matched_req_skills:
            continue

        found_related = False
        for cand_norm, cand_original in normalized_candidate.items():
            if are_skills_related(cand_original, req_name):
                related_matches.append(RelatedSkillMatch(
                    candidate_skill=cand_original,
                    required_skill=req_name,
                    explanation=f"{cand_original} is a closely related technology / framework for {req_name}"
                ))
                matched_req_skills.add(norm_req)
                found_related = True
                break

        if not found_related:
            missing_skills.append(req_name)

    return SkillMatchDetails(
        matched_skills=matched_skills,
        related_skills=related_matches,
        missing_skills=missing_skills
    )
