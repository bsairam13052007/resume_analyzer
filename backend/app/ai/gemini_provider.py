import os
import json
import logging
import httpx
from typing import Dict, Any
from app.ai.provider import AIProvider, QualitativeAnalysisResult
from app.schemas.analysis import SkillMatchDetails

logger = logging.getLogger(__name__)

class GeminiProvider(AIProvider):
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={self.api_key}"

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

        IMPORTANT: Respond ONLY with valid JSON. Do not include markdown code block syntax or extra text.
        """

        try:
            headers = {"Content-Type": "application/json"}
            payload = {
                "contents": [{"parts": [{"text": prompt}]}]
            }
            with httpx.Client(timeout=15.0) as client:
                resp = client.post(self.endpoint, headers=headers, json=payload)
                resp.raise_for_status()
                data = resp.json()
                text_response = data['candidates'][0]['content']['parts'][0]['text']
                
                # Strip ```json if present
                clean_json = text_response.strip()
                if clean_json.startswith("```"):
                    clean_json = clean_json.split("\n", 1)[1].rsplit("```", 1)[0].strip()
                    
                parsed = json.loads(clean_json)
                return QualitativeAnalysisResult(**parsed)
        except Exception as e:
            logger.error(f"Gemini API call failed: {e}. Falling back to RuleBasedFallbackProvider.")
            raise e
