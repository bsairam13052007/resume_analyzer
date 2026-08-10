from app.schemas.analysis import SkillMatchDetails, RelatedSkillMatch
from app.matching.scoring import calculate_eligibility_score

def test_calculate_eligibility_score():
    skill_matches = SkillMatchDetails(
        matched_skills=["Python", "SQL"],
        related_skills=[RelatedSkillMatch(candidate_skill="PyTorch", required_skill="Machine Learning", explanation="related")],
        missing_skills=["Docker"]
    )
    required_job_skills = [
        {"skill_name": "Python", "required": True},
        {"skill_name": "SQL", "required": True},
        {"skill_name": "Machine Learning", "required": True},
        {"skill_name": "Docker", "required": True}
    ]
    
    score, components, status, explanation = calculate_eligibility_score(
        skill_matches=skill_matches,
        required_job_skills=required_job_skills,
        candidate_education=[{"degree": "B.E. Computer Science"}],
        job_education_req="Bachelor's",
        candidate_experience_years=1.0,
        job_experience_req="0-2 years",
        candidate_projects=[{"name": "App", "description": "built app"}],
        candidate_certifications=[],
        job_certifications=[]
    )

    assert 0 <= score <= 100
    assert status in ["Excellent Match", "Good Match", "Moderate Match", "Needs Improvement"]
    assert components.skills_score > 0
    assert components.education_score == 100.0
