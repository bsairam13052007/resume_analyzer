import re
from typing import Dict, Optional, List

SKILL_ALIASES: Dict[str, str] = {
    "js": "JavaScript",
    "javascript": "JavaScript",
    "ts": "TypeScript",
    "typescript": "TypeScript",
    "react": "React",
    "reactjs": "React",
    "react.js": "React",
    "node": "Node.js",
    "nodejs": "Node.js",
    "node.js": "Node.js",
    "py": "Python",
    "python": "Python",
    "cpp": "C++",
    "c++": "C++",
    "c#": "C#",
    "csharp": "C#",
    ".net": ".NET",
    "dotnet": ".NET",
    "postgres": "PostgreSQL",
    "postgresql": "PostgreSQL",
    "postgre sql": "PostgreSQL",
    "mongo": "MongoDB",
    "mongodb": "MongoDB",
    "ml": "Machine Learning",
    "machine learning": "Machine Learning",
    "dl": "Deep Learning",
    "deep learning": "Deep Learning",
    "pytorch": "PyTorch",
    "tensorflow": "TensorFlow",
    "keras": "Keras",
    "fastapi": "FastAPI",
    "django": "Django",
    "flask": "Flask",
    "spring boot": "Spring Boot",
    "react": "React",
    "angular": "Angular",
    "vue": "Vue",
    "next.js": "Next.js",
    "express": "Express",
    "ai": "Artificial Intelligence",
    "artificial intelligence": "Artificial Intelligence",
    "k8s": "Kubernetes",
    "kubernetes": "Kubernetes",
    "aws": "Amazon Web Services",
    "amazon web services": "Amazon Web Services",
    "gcp": "Google Cloud Platform",
    "google cloud platform": "Google Cloud Platform",
    "google cloud": "Google Cloud Platform",
    "azure": "Azure",
    "microsoft azure": "Azure",
    "git": "Git",
    "github": "Git",
    "html": "HTML5",
    "html5": "HTML5",
    "css": "CSS3",
    "css3": "CSS3",
    "ci/cd": "CI/CD",
    "cicd": "CI/CD",
    "continuous integration": "CI/CD",
    "sql": "SQL",
    "bash": "Bash",
    "shell": "Bash",
    "shell scripting": "Bash",
    "dsa": "Data Structures",
    "data structures": "Data Structures",
    "algo": "Algorithms",
    "algorithms": "Algorithms",
    "oop": "OOP",
    "object oriented programming": "OOP",
}

# Related Skill Taxonomy (Candidate Skill -> Related Skill / General Domain)
SKILL_TAXONOMY: Dict[str, List[str]] = {
    "PyTorch": ["Machine Learning", "Deep Learning", "Python", "Artificial Intelligence"],
    "TensorFlow": ["Machine Learning", "Deep Learning", "Python", "Artificial Intelligence"],
    "Keras": ["Machine Learning", "Deep Learning", "Python"],
    "PostgreSQL": ["SQL", "Database"],
    "MySQL": ["SQL", "Database"],
    "Oracle": ["SQL", "Database"],
    "SQLite": ["SQL", "Database"],
    "Redshift": ["SQL", "Database", "Amazon Web Services"],
    "DynamoDB": ["NoSQL", "Database", "Amazon Web Services"],
    "MongoDB": ["NoSQL", "Database"],
    "React": ["Frontend", "JavaScript", "TypeScript", "Web Development"],
    "Angular": ["Frontend", "TypeScript", "Web Development"],
    "Vue": ["Frontend", "JavaScript", "Web Development"],
    "Next.js": ["React", "JavaScript", "TypeScript", "Frontend"],
    "Express": ["Node.js", "JavaScript", "Backend"],
    "FastAPI": ["Python", "Backend", "REST API"],
    "Django": ["Python", "Backend", "REST API"],
    "Flask": ["Python", "Backend", "REST API"],
    "Spring Boot": ["Java", "Backend", "Microservices", "REST API"],
    "Amazon Web Services": ["Cloud", "DevOps"],
    "Azure": ["Cloud", "DevOps"],
    "Google Cloud Platform": ["Cloud", "DevOps"],
    "Docker": ["Containerization", "DevOps"],
    "Kubernetes": ["Containerization", "DevOps", "Docker"],
    "Terraform": ["Infrastructure as Code", "DevOps", "Cloud"],
    "Ansible": ["DevOps", "Automation"],
    "Wireshark": ["Network Security", "Cybersecurity"],
    "SIEM": ["Cybersecurity", "Security"],
    "Ethical Hacking": ["Cybersecurity", "Penetration Testing"],
    "Power BI": ["Data Visualization", "Analytics", "SQL"],
    "Tableau": ["Data Visualization", "Analytics", "SQL"],
    "Excel": ["Analytics", "Data Visualization"],
}

def normalize_skill(skill_name: str) -> str:
    cleaned = skill_name.strip().lower()
    return SKILL_ALIASES.get(cleaned, skill_name.strip().title())

def get_related_domains(skill_name: str) -> List[str]:
    norm = normalize_skill(skill_name)
    return SKILL_TAXONOMY.get(norm, [])

def are_skills_related(candidate_skill: str, required_skill: str) -> bool:
    norm_cand = normalize_skill(candidate_skill)
    norm_req = normalize_skill(required_skill)

    if norm_cand.lower() == norm_req.lower():
        return True

    cand_domains = [d.lower() for d in SKILL_TAXONOMY.get(norm_cand, [])]
    req_domains = [d.lower() for d in SKILL_TAXONOMY.get(norm_req, [])]

    if norm_req.lower() in cand_domains or norm_cand.lower() in req_domains:
        return True

    # Check common domain overlap
    if set(cand_domains).intersection(set(req_domains)):
        return True

    return False
