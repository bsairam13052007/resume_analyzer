import json
import logging
import httpx
from typing import Dict, Any
from app.ai.provider import AIProvider, QualitativeAnalysisResult
from app.schemas.analysis import SkillMatchDetails

logger = logging.getLogger(__name__)

class OllamaProvider(AIProvider):
    def __init__(self, base_url: str = "http://localhost:11434", model: str = "qwen2.5:3b"):
        self.base_url = base_url
        self.model = model

    def analyze_resume_eligibility(
        self,
        candidate_data: Dict[str, Any],
        job_role_data: Dict[str, Any],
        skill_matches: SkillMatchDetails,
        overall_score: float
    ) -> QualitativeAnalysisResult:
        
        prompt = f"""
        Analyze candidate fit for a job role. Return strictly JSON.

        Candidate: {json.dumps(candidate_data)}
        Job Role: {json.dumps(job_role_data)}
        Skill Matches: Exact={skill_matches.matched_skills}, Related={[r.model_dump() for r in skill_matches.related_skills]}, Missing={skill_matches.missing_skills}
        Overall Score: {overall_score}%

        JSON Format required:
        {{
          "strengths": ["string"],
          "weaknesses": ["string"],
          "skill_gaps": [{{"skill":"str","priority":"High|Medium|Low","why_it_matters":"str","what_to_learn":"str","suggested_path":"str"}}],
          "recommendations": ["string"],
          "resume_improvements": [{{"section":"str","current_issue":"str","suggested_rewrite":"str"}}],
          "summary": "string"
        }}
        """

        payload = {
            "model": self.model,
            "prompt": prompt,
            "stream": False,
            "format": "json"
        }

        try:
            with httpx.Client(timeout=30.0) as client:
                resp = client.post(f"{self.base_url}/api/generate", json=payload)
                resp.raise_for_status()
                data = resp.json()
                content = data.get("response", "{}")
                parsed = json.loads(content)
                return QualitativeAnalysisResult(**parsed)
        except Exception as e:
            logger.error(f"Ollama local model API call failed: {e}. Falling back to RuleBasedFallbackProvider.")
            raise e
