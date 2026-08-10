from app.matching.normalizer import normalize_skill, are_skills_related

def test_skill_normalization():
    assert normalize_skill("JS") == "JavaScript"
    assert normalize_skill("ReactJS") == "React"
    assert normalize_skill("Postgre SQL") == "PostgreSQL"
    assert normalize_skill("K8s") == "Kubernetes"
    assert normalize_skill("AWS") == "Amazon Web Services"

def test_skill_relation():
    assert are_skills_related("PyTorch", "Machine Learning") == True
    assert are_skills_related("React", "JavaScript") == True
    assert are_skills_related("PostgreSQL", "SQL") == True
    assert are_skills_related("Docker", "Kubernetes") == True
