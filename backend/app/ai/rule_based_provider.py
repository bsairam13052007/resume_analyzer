from typing import Dict, Any, List
from app.ai.provider import AIProvider, QualitativeAnalysisResult
from app.schemas.analysis import SkillGapItem, ResumeImprovementItem, SkillMatchDetails

class RuleBasedFallbackProvider(AIProvider):
    def analyze_resume_eligibility(
        self,
        candidate_data: Dict[str, Any],
        job_role_data: Dict[str, Any],
        skill_matches: SkillMatchDetails,
        overall_score: float
    ) -> QualitativeAnalysisResult:
        
        company = job_role_data.get("company_name", "Target Company")
        title = job_role_data.get("title", "Target Role")
        cand_skills = candidate_data.get("skills", [])
        matched = skill_matches.matched_skills
        related = [r.required_skill for r in skill_matches.related_skills]
        missing = skill_matches.missing_skills

        # 1. Strengths
        strengths = []
        if matched:
            strengths.append(f"Strong match on core required technical skills: {', '.join(matched[:4])}.")
        if related:
            strengths.append(f"Possesses closely transferable skills ({', '.join(related[:3])}) applicable to key job requirements.")
        if candidate_data.get("education"):
            degree_name = candidate_data["education"][0].get("degree", "Degree")
            strengths.append(f"Holds relevant academic background ({degree_name}) matching job criteria.")
        if candidate_data.get("projects"):
            strengths.append(f"Demonstrated hands-on experience through {len(candidate_data['projects'])} technical projects.")
        if not strengths:
            strengths.append("Demonstrates solid foundational technical interest and enthusiasm.")

        # 2. Weaknesses
        weaknesses = []
        if missing:
            weaknesses.append(f"Lacks key required technologies specified by {company}: {', '.join(missing[:4])}.")
        if candidate_data.get("years_of_experience", 0) < 1.0:
            weaknesses.append("Limited formal corporate work experience; profile relies primarily on academic or personal projects.")
        if not candidate_data.get("certifications"):
            weaknesses.append("Missing industry-recognized certifications for the role.")
        if not weaknesses:
            weaknesses.append("Minor gap in advanced domain-specific toolings.")

        # 3. Skill Gaps (Prioritized with learning paths)
        skill_gaps: List[SkillGapItem] = []
        for i, sk in enumerate(missing):
            priority = "High" if i == 0 else "Medium" if i <= 2 else "Low"
            skill_gaps.append(SkillGapItem(
                skill=sk,
                priority=priority,
                why_it_matters=f"{sk} is explicitly listed in {company}'s requirements for {title}.",
                what_to_learn=f"Core syntax, official documentation, practical build pipelines, and production patterns for {sk}.",
                suggested_path=f"1. Complete an online tutorial on {sk}. 2. Implement a mini-project incorporating {sk}. 3. Add to your resume GitHub repository."
            ))

        if not skill_gaps:
            skill_gaps.append(SkillGapItem(
                skill="Advanced System Architecture",
                priority="Low",
                why_it_matters="Helpful for senior career progression.",
                what_to_learn="Microservices design and cloud deployment patterns.",
                suggested_path="Read high-scale system design case studies."
            ))

        # 4. Recommendations
        recommendations = [
            f"Build a featured project utilizing missing technologies like {missing[0]}." if missing else "Optimize existing projects with comprehensive READMEs and live demos.",
            "Incorporate measurable outcomes and metrics into your project bullet points (e.g. 'Improved speed by 25%').",
            "Obtain a foundational cloud certification (such as AWS Cloud Practitioner or Azure Fundamentals) to strengthen your profile.",
            "Tailor your resume headline specifically for the " + title + " role at " + company + "."
        ]

        # 5. Resume Improvements (Before & After suggestions)
        resume_improvements = [
            ResumeImprovementItem(
                section="Project Descriptions",
                current_issue="Generic responsibility descriptions without quantifiable impact (e.g. 'Created a web application').",
                suggested_rewrite=f"Developed a responsive {title} application using {cand_skills[0] if cand_skills else 'React'} and REST APIs, reducing page load times by 35% and supporting 500+ active users."
            ),
            ResumeImprovementItem(
                section="Skills Section",
                current_issue="Unstructured list of technologies missing specific keywords.",
                suggested_rewrite=f"Group skills clearly by domain: Languages ({', '.join(candidate_data.get('programming_languages', ['Python', 'SQL'])[:3])}), Frameworks ({', '.join(candidate_data.get('frameworks', ['React', 'FastAPI'])[:3])}), Tools & Cloud ({', '.join(candidate_data.get('cloud_technologies', ['AWS', 'Git'])[:3])})."
            )
        ]

        summary = f"Candidate shows a {overall_score}% eligibility match for {company}'s {title} role. Addressing top missing skills ({', '.join(missing[:3])}) will significantly boost profile competitiveness."

        return QualitativeAnalysisResult(
            strengths=strengths,
            weaknesses=weaknesses,
            skill_gaps=skill_gaps,
            recommendations=recommendations,
            resume_improvements=resume_improvements,
            summary=summary
        )
