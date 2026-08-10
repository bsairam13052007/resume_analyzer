from app.matching.engine import match_skills

def test_match_skills_classification():
    candidate_skills = ["Python", "PyTorch", "Git"]
    required_job_skills = [
        {"skill_name": "Python", "required": True},
        {"skill_name": "Machine Learning", "required": True},
        {"skill_name": "Docker", "required": True}
    ]

    matches = match_skills(candidate_skills, required_job_skills)
    
    assert "Python" in matches.matched_skills
    assert len(matches.related_skills) == 1
    assert matches.related_skills[0].candidate_skill == "PyTorch"
    assert matches.related_skills[0].required_skill == "Machine Learning"
    assert "Docker" in matches.missing_skills
