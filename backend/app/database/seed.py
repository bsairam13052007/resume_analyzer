import logging
from sqlalchemy.orm import Session
from app.database.connection import engine, SessionLocal, Base
from app.models.company import Company
from app.models.job_role import JobRole
from app.models.job_skill import JobSkill
from app.models.job_certification import JobCertification

logger = logging.getLogger(__name__)

SEED_DATA = [
    {
        "company": {
            "name": "Google",
            "website": "https://careers.google.com",
            "industry": "Technology",
            "description": "Multinational technology company focusing on search, cloud computing, software, and AI."
        },
        "roles": [
            {
                "title": "Software Engineer",
                "description": "Develop scalable systems, algorithm optimization, and high-performance cloud applications.",
                "experience_required": "0-3 years",
                "education_required": "Bachelor's or Master's in CS, IT, or related STEM field",
                "skills": [
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "C++", "normalized_name": "C++", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Java", "normalized_name": "Java", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Data Structures", "normalized_name": "Data Structures", "category": "Core CS", "importance": "High", "required": True},
                    {"skill_name": "Algorithms", "normalized_name": "Algorithms", "category": "Core CS", "importance": "High", "required": True},
                    {"skill_name": "Git", "normalized_name": "Git", "category": "Tool", "importance": "Medium", "required": True},
                    {"skill_name": "System Design", "normalized_name": "System Design", "category": "Architecture", "importance": "High", "required": False},
                    {"skill_name": "Google Cloud Platform", "normalized_name": "Google Cloud Platform", "category": "Cloud", "importance": "Medium", "required": False},
                    {"skill_name": "Kubernetes", "normalized_name": "Kubernetes", "category": "DevOps", "importance": "Medium", "required": False},
                    {"skill_name": "Docker", "normalized_name": "Docker", "category": "DevOps", "importance": "Medium", "required": False}
                ],
                "certifications": [
                    {"certification_name": "Google Associate Cloud Engineer", "required": False}
                ]
            },
            {
                "title": "AI / ML Engineer",
                "description": "Design deep learning models, natural language processing pipelines, and scalable AI infrastructure.",
                "experience_required": "1-3 years",
                "education_required": "Bachelor's or Master's in CS, Data Science, or AI",
                "skills": [
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "PyTorch", "normalized_name": "PyTorch", "category": "Framework", "importance": "High", "required": True},
                    {"skill_name": "TensorFlow", "normalized_name": "TensorFlow", "category": "Framework", "importance": "High", "required": True},
                    {"skill_name": "Machine Learning", "normalized_name": "Machine Learning", "category": "AI", "importance": "High", "required": True},
                    {"skill_name": "Deep Learning", "normalized_name": "Deep Learning", "category": "AI", "importance": "High", "required": True},
                    {"skill_name": "SQL", "normalized_name": "SQL", "category": "Database", "importance": "Medium", "required": True},
                    {"skill_name": "MLOps", "normalized_name": "MLOps", "category": "DevOps", "importance": "Medium", "required": False},
                    {"skill_name": "Transformers", "normalized_name": "Transformers", "category": "AI", "importance": "High", "required": False}
                ],
                "certifications": [
                    {"certification_name": "TensorFlow Developer Certificate", "required": False}
                ]
            }
        ]
    },
    {
        "company": {
            "name": "Microsoft",
            "website": "https://careers.microsoft.com",
            "industry": "Technology",
            "description": "Global leader in operating systems, cloud services (Azure), enterprise software, and hardware."
        },
        "roles": [
            {
                "title": "Software Engineer",
                "description": "Build high-impact cloud features for Azure, Windows, and Office 365 services.",
                "experience_required": "0-2 years",
                "education_required": "Bachelor's in Computer Science, Software Engineering, or equivalent",
                "skills": [
                    {"skill_name": "C#", "normalized_name": "C#", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": ".NET", "normalized_name": ".NET", "category": "Framework", "importance": "High", "required": True},
                    {"skill_name": "C++", "normalized_name": "C++", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Data Structures", "normalized_name": "Data Structures", "category": "Core CS", "importance": "High", "required": True},
                    {"skill_name": "Algorithms", "normalized_name": "Algorithms", "category": "Core CS", "importance": "High", "required": True},
                    {"skill_name": "SQL", "normalized_name": "SQL", "category": "Database", "importance": "Medium", "required": True},
                    {"skill_name": "Azure", "normalized_name": "Azure", "category": "Cloud", "importance": "High", "required": False},
                    {"skill_name": "Docker", "normalized_name": "Docker", "category": "DevOps", "importance": "Medium", "required": False},
                    {"skill_name": "Git", "normalized_name": "Git", "category": "Tool", "importance": "Medium", "required": True}
                ],
                "certifications": [
                    {"certification_name": "Microsoft Certified: Azure Fundamentals (AZ-900)", "required": False}
                ]
            },
            {
                "title": "Data Analyst",
                "description": "Analyze business metrics, build Power BI dashboards, and generate predictive operational insights.",
                "experience_required": "0-2 years",
                "education_required": "Bachelor's in Statistics, CS, Information Systems, or Business Analytics",
                "skills": [
                    {"skill_name": "SQL", "normalized_name": "SQL", "category": "Database", "importance": "High", "required": True},
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Excel", "normalized_name": "Excel", "category": "Tool", "importance": "Medium", "required": True},
                    {"skill_name": "Power BI", "normalized_name": "Power BI", "category": "Visualization", "importance": "High", "required": True},
                    {"skill_name": "Data Visualization", "normalized_name": "Data Visualization", "category": "Analytics", "importance": "High", "required": True},
                    {"skill_name": "Statistics", "normalized_name": "Statistics", "category": "Analytics", "importance": "Medium", "required": True},
                    {"skill_name": "R", "normalized_name": "R", "category": "Language", "importance": "Low", "required": False}
                ],
                "certifications": [
                    {"certification_name": "Microsoft Certified: Power BI Data Analyst Associate", "required": False}
                ]
            }
        ]
    },
    {
        "company": {
            "name": "Amazon",
            "website": "https://www.amazon.jobs",
            "industry": "E-Commerce & Cloud Computing",
            "description": "Pioneer in e-commerce, cloud infrastructure (AWS), digital streaming, and artificial intelligence."
        },
        "roles": [
            {
                "title": "Software Development Engineer (SDE-1)",
                "description": "Solve complex operational problems at scale using distributed microservices and AWS.",
                "experience_required": "0-2 years",
                "education_required": "Bachelor's or Master's in CS or Software Engineering",
                "skills": [
                    {"skill_name": "Java", "normalized_name": "Java", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Object Oriented Programming", "normalized_name": "OOP", "category": "Core CS", "importance": "High", "required": True},
                    {"skill_name": "Data Structures", "normalized_name": "Data Structures", "category": "Core CS", "importance": "High", "required": True},
                    {"skill_name": "Distributed Systems", "normalized_name": "Distributed Systems", "category": "Architecture", "importance": "High", "required": True},
                    {"skill_name": "Amazon Web Services", "normalized_name": "Amazon Web Services", "category": "Cloud", "importance": "High", "required": False},
                    {"skill_name": "DynamoDB", "normalized_name": "DynamoDB", "category": "Database", "importance": "Medium", "required": False},
                    {"skill_name": "Git", "normalized_name": "Git", "category": "Tool", "importance": "Medium", "required": True}
                ],
                "certifications": [
                    {"certification_name": "AWS Certified Developer – Associate", "required": False}
                ]
            },
            {
                "title": "Data Analyst",
                "description": "Transform unstructured telemetry and supply chain data into clear executive insights.",
                "experience_required": "1-3 years",
                "education_required": "Degree in Data Analytics, Math, CS, or Engineering",
                "skills": [
                    {"skill_name": "SQL", "normalized_name": "SQL", "category": "Database", "importance": "High", "required": True},
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Tableau", "normalized_name": "Tableau", "category": "Visualization", "importance": "High", "required": True},
                    {"skill_name": "ETL", "normalized_name": "ETL", "category": "Data Engineering", "importance": "Medium", "required": True},
                    {"skill_name": "Redshift", "normalized_name": "Redshift", "category": "Database", "importance": "Medium", "required": False}
                ],
                "certifications": [
                    {"certification_name": "AWS Certified Data Analytics", "required": False}
                ]
            }
        ]
    },
    {
        "company": {
            "name": "TCS",
            "website": "https://www.tcs.com/careers",
            "industry": "IT Services & Consulting",
            "description": "Global IT services, consulting, and business solutions organization."
        },
        "roles": [
            {
                "title": "Java Developer",
                "description": "Develop enterprise web applications using Spring Boot, REST APIs, and relational databases.",
                "experience_required": "0-2 years",
                "education_required": "B.E. / B.Tech / MCA / B.Sc in CS or IT",
                "skills": [
                    {"skill_name": "Java", "normalized_name": "Java", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Spring Boot", "normalized_name": "Spring Boot", "category": "Framework", "importance": "High", "required": True},
                    {"skill_name": "REST API", "normalized_name": "REST API", "category": "Backend", "importance": "High", "required": True},
                    {"skill_name": "SQL", "normalized_name": "SQL", "category": "Database", "importance": "High", "required": True},
                    {"skill_name": "MySQL", "normalized_name": "MySQL", "category": "Database", "importance": "Medium", "required": True},
                    {"skill_name": "Git", "normalized_name": "Git", "category": "Tool", "importance": "Medium", "required": True},
                    {"skill_name": "Hibernate", "normalized_name": "Hibernate", "category": "Framework", "importance": "Medium", "required": False},
                    {"skill_name": "Microservices", "normalized_name": "Microservices", "category": "Architecture", "importance": "Medium", "required": False}
                ],
                "certifications": [
                    {"certification_name": "Oracle Certified Associate Java SE", "required": False}
                ]
            },
            {
                "title": "System Engineer",
                "description": "Provide IT infrastructure management, system administration, and client support.",
                "experience_required": "0-2 years",
                "education_required": "Bachelor's in Engineering or Computer Applications",
                "skills": [
                    {"skill_name": "Linux", "normalized_name": "Linux", "category": "OS", "importance": "High", "required": True},
                    {"skill_name": "Networking", "normalized_name": "Networking", "category": "Infrastructure", "importance": "High", "required": True},
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Scripting", "importance": "Medium", "required": True},
                    {"skill_name": "Shell Scripting", "normalized_name": "Bash", "category": "Scripting", "importance": "Medium", "required": True},
                    {"skill_name": "SQL", "normalized_name": "SQL", "category": "Database", "importance": "Medium", "required": True}
                ],
                "certifications": [
                    {"certification_name": "CompTIA Network+", "required": False}
                ]
            }
        ]
    },
    {
        "company": {
            "name": "Infosys",
            "website": "https://www.infosys.com/careers",
            "industry": "IT Services & Consulting",
            "description": "Next-generation digital services and consulting multinational corporation."
        },
        "roles": [
            {
                "title": "Full Stack Developer",
                "description": "Build end-to-end responsive web interfaces and secure backend API microservices.",
                "experience_required": "0-2 years",
                "education_required": "B.E / B.Tech / MCA",
                "skills": [
                    {"skill_name": "JavaScript", "normalized_name": "JavaScript", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "React", "normalized_name": "React", "category": "Frontend", "importance": "High", "required": True},
                    {"skill_name": "Node.js", "normalized_name": "Node.js", "category": "Backend", "importance": "High", "required": True},
                    {"skill_name": "HTML5", "normalized_name": "HTML5", "category": "Frontend", "importance": "Medium", "required": True},
                    {"skill_name": "CSS3", "normalized_name": "CSS3", "category": "Frontend", "importance": "Medium", "required": True},
                    {"skill_name": "PostgreSQL", "normalized_name": "PostgreSQL", "category": "Database", "importance": "Medium", "required": True},
                    {"skill_name": "MongoDB", "normalized_name": "MongoDB", "category": "Database", "importance": "Medium", "required": False},
                    {"skill_name": "Docker", "normalized_name": "Docker", "category": "DevOps", "importance": "Medium", "required": False}
                ],
                "certifications": [
                    {"certification_name": "Full Stack Web Developer Certification", "required": False}
                ]
            }
        ]
    },
    {
        "company": {
            "name": "Wipro",
            "website": "https://careers.wipro.com",
            "industry": "IT & Business Process Services",
            "description": "Leading global information technology, consulting, and business process services company."
        },
        "roles": [
            {
                "title": "Web Developer",
                "description": "Create modern UI components, optimize cross-browser web apps, and integrate third-party APIs.",
                "experience_required": "0-2 years",
                "education_required": "B.Sc CS, BCA, B.E., or B.Tech",
                "skills": [
                    {"skill_name": "HTML5", "normalized_name": "HTML5", "category": "Frontend", "importance": "High", "required": True},
                    {"skill_name": "CSS3", "normalized_name": "CSS3", "category": "Frontend", "importance": "High", "required": True},
                    {"skill_name": "JavaScript", "normalized_name": "JavaScript", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Bootstrap", "normalized_name": "Bootstrap", "category": "Frontend", "importance": "Medium", "required": True},
                    {"skill_name": "React", "normalized_name": "React", "category": "Frontend", "importance": "Medium", "required": False},
                    {"skill_name": "Git", "normalized_name": "Git", "category": "Tool", "importance": "Medium", "required": True}
                ],
                "certifications": []
            }
        ]
    },
    {
        "company": {
            "name": "Accenture",
            "website": "https://www.accenture.com/careers",
            "industry": "Professional Services & Security Consulting",
            "description": "Global professional services company with leading capabilities in digital, cloud, and security."
        },
        "roles": [
            {
                "title": "Cybersecurity Analyst",
                "description": "Monitor security threats, conduct vulnerability assessments, and implement incident response controls.",
                "experience_required": "0-3 years",
                "education_required": "Bachelor's in Cybersecurity, CS, IT, or Electrical Engineering",
                "skills": [
                    {"skill_name": "Network Security", "normalized_name": "Network Security", "category": "Security", "importance": "High", "required": True},
                    {"skill_name": "Ethical Hacking", "normalized_name": "Ethical Hacking", "category": "Security", "importance": "High", "required": True},
                    {"skill_name": "Wireshark", "normalized_name": "Wireshark", "category": "Tool", "importance": "Medium", "required": True},
                    {"skill_name": "SIEM", "normalized_name": "SIEM", "category": "Security", "importance": "High", "required": True},
                    {"skill_name": "Linux", "normalized_name": "Linux", "category": "OS", "importance": "Medium", "required": True},
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Scripting", "importance": "Medium", "required": False},
                    {"skill_name": "Firewalls", "normalized_name": "Firewalls", "category": "Security", "importance": "Medium", "required": True}
                ],
                "certifications": [
                    {"certification_name": "CompTIA Security+", "required": True},
                    {"certification_name": "Certified Ethical Hacker (CEH)", "required": False}
                ]
            },
            {
                "title": "Cloud Engineer",
                "description": "Design and manage multi-cloud infrastructure automation and cloud migration pipelines.",
                "experience_required": "1-3 years",
                "education_required": "Bachelor's in CS, IT, or Software Engineering",
                "skills": [
                    {"skill_name": "Amazon Web Services", "normalized_name": "Amazon Web Services", "category": "Cloud", "importance": "High", "required": True},
                    {"skill_name": "Azure", "normalized_name": "Azure", "category": "Cloud", "importance": "High", "required": True},
                    {"skill_name": "Terraform", "normalized_name": "Terraform", "category": "DevOps", "importance": "High", "required": True},
                    {"skill_name": "Docker", "normalized_name": "Docker", "category": "DevOps", "importance": "Medium", "required": True},
                    {"skill_name": "Kubernetes", "normalized_name": "Kubernetes", "category": "DevOps", "importance": "Medium", "required": False},
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Scripting", "importance": "Medium", "required": True}
                ],
                "certifications": [
                    {"certification_name": "AWS Solutions Architect Associate", "required": False}
                ]
            }
        ]
    },
    {
        "company": {
            "name": "IBM",
            "website": "https://www.ibm.com/employment",
            "industry": "Hybrid Cloud & Artificial Intelligence",
            "description": "Pioneering research and technology enterprise offering cloud solutions, quantum computing, and AI (watsonx)."
        },
        "roles": [
            {
                "title": "DevOps Engineer",
                "description": "Automate CI/CD build pipelines, infrastructure monitoring, and containerized cloud deployments.",
                "experience_required": "1-3 years",
                "education_required": "Bachelor's in Computer Science, Software Engineering, or related",
                "skills": [
                    {"skill_name": "Docker", "normalized_name": "Docker", "category": "DevOps", "importance": "High", "required": True},
                    {"skill_name": "Kubernetes", "normalized_name": "Kubernetes", "category": "DevOps", "importance": "High", "required": True},
                    {"skill_name": "CI/CD", "normalized_name": "CI/CD", "category": "DevOps", "importance": "High", "required": True},
                    {"skill_name": "Jenkins", "normalized_name": "Jenkins", "category": "Tool", "importance": "Medium", "required": True},
                    {"skill_name": "Git", "normalized_name": "Git", "category": "Tool", "importance": "Medium", "required": True},
                    {"skill_name": "Ansible", "normalized_name": "Ansible", "category": "DevOps", "importance": "Medium", "required": False},
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Scripting", "importance": "Medium", "required": True},
                    {"skill_name": "Linux", "normalized_name": "Linux", "category": "OS", "importance": "High", "required": True}
                ],
                "certifications": [
                    {"certification_name": "Certified Kubernetes Administrator (CKA)", "required": False}
                ]
            }
        ]
    },
    {
        "company": {
            "name": "Cognizant",
            "website": "https://careers.cognizant.com",
            "industry": "IT Services & Business Consulting",
            "description": "Global technology company engineering modern businesses to improve everyday lives."
        },
        "roles": [
            {
                "title": "Software Developer",
                "description": "Develop and maintain robust web services, database schemas, and client applications.",
                "experience_required": "0-2 years",
                "education_required": "Bachelor's in CS, IT, or Engineering",
                "skills": [
                    {"skill_name": "C++", "normalized_name": "C++", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "Python", "normalized_name": "Python", "category": "Language", "importance": "High", "required": True},
                    {"skill_name": "SQL", "normalized_name": "SQL", "category": "Database", "importance": "High", "required": True},
                    {"skill_name": "Git", "normalized_name": "Git", "category": "Tool", "importance": "Medium", "required": True},
                    {"skill_name": "Data Structures", "normalized_name": "Data Structures", "category": "Core CS", "importance": "High", "required": True}
                ],
                "certifications": []
            }
        ]
    }
]

def seed_db(db: Session):
    Base.metadata.create_all(bind=engine)
    
    # Check if data already exists
    existing_companies = db.query(Company).count()
    if existing_companies > 0:
        logger.info("Database already seeded with sample company and job role requirements.")
        return

    logger.info("Seeding database with sample companies and job roles...")
    for item in SEED_DATA:
        comp_data = item["company"]
        company = Company(
            name=comp_data["name"],
            website=comp_data["website"],
            industry=comp_data["industry"],
            description=comp_data["description"]
        )
        db.add(company)
        db.flush()

        for role_data in item["roles"]:
            role = JobRole(
                company_id=company.id,
                title=role_data["title"],
                description=role_data["description"],
                experience_required=role_data["experience_required"],
                education_required=role_data["education_required"]
            )
            db.add(role)
            db.flush()

            for sk in role_data.get("skills", []):
                skill = JobSkill(
                    job_role_id=role.id,
                    skill_name=sk["skill_name"],
                    normalized_name=sk["normalized_name"],
                    category=sk.get("category", "General"),
                    importance=sk.get("importance", "High"),
                    required=sk.get("required", True)
                )
                db.add(skill)

            for cert in role_data.get("certifications", []):
                certification = JobCertification(
                    job_role_id=role.id,
                    certification_name=cert["certification_name"],
                    required=cert.get("required", False)
                )
                db.add(certification)

    db.commit()
    logger.info("Database seeding completed successfully!")

if __name__ == "__main__":
    db = SessionLocal()
    try:
        seed_db(db)
    finally:
        db.close()
