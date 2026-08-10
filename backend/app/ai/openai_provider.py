import json
import logging
import httpx
from typing import Dict, Any
from app.ai.provider import AIProvider, QualitativeAnalysisResult
from app.schemas.analysis import SkillMatchDetails

logger = logging.getLogger(__name__)

class OpenAIProvider(AIProvider):
    def __init__(self, api_key: str, base_url: str = "https://api.openai.com/v1"):
        self.api_key = api_key
        self.base_url = base_url

    def analyze_resume_eligibility(
        self,
        candidate_data: Dict[str, Any],
        job_role_data: Dict[str, Any],
        skill_matches: SkillMatchDetails,
        overall_score: float
    ) -> QualitativeAnalysisResult:
        
        prompt = f"""
        You are an expert HR AI Analyzer evaluating candidate fit for a job role.

        Candidate Profile:
        {json.dumps(candidate_data, indent=2)}

        Target Job Role:
        {json.dumps(job_role_data, indent=2)}

        Calculated Skill Matches:
        - Exact Matched Skills: {skill_matches.matched_skills}
        - Related Skills: {[r.model_dump() for r in skill_matches.related_skills]}
        - Missing Skills: {skill_matches.missing_skills}
        - Overall Eligibility Score: {overall_score}%

        Provide a structured qualitative analysis JSON matching this EXACT schema:
        {{
          "strengths": ["list of candidate strengths"],
          "weaknesses": ["list of candidate weaknesses"],
          "skill_gaps": [
             {{
               "skill": "Skill Name",
               "priority": "High|Medium|Low",
               "why_it_matters": "Explanation",
               "what_to_learn": "Topics to master",
               "suggested_path": "Step by step learning path"
             }}
          ],
          "recommendations": ["actionable advice items"],
          "resume_improvements": [
             {{
               "section": "Section Name",
               "current_issue": "Problem identified",
               "suggested_rewrite": "Quantified before/after suggestion"
             }}
          ],
          "summary": "Brief executive summary"
        }}

        Respond ONLY with valid JSON.
        """

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        payload = {
            "model": "gpt-4o-mini",
            "messages": [
                {"role": "system", "content": "You are a professional HR resume analyzer returning JSON output."},
                {"role": "user", "content": prompt}
            ],
            "response_format": {"type": "json_object"}
        }

        try:
            with httpx.Client(timeout=15.0) as client:
                resp = client.post(f"{self.base_url}/chat/completions", headers=headers, json=payload)
                resp.raise_for_status()
                data = resp.json()
                content = data["choices"][0]["message"]["content"]
                parsed = json.loads(content)
                return QualitativeAnalysisResult(**parsed)
        except Exception as e:
            logger.error(f"OpenAI API call failed: {e}. Falling back to RuleBasedFallbackProvider.")
            raise e
