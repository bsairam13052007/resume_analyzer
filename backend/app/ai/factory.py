import os
import logging
from app.ai.provider import AIProvider
from app.ai.rule_based_provider import RuleBasedFallbackProvider
from app.ai.gemini_provider import GeminiProvider
from app.ai.openai_provider import OpenAIProvider
from app.ai.ollama_provider import OllamaProvider

logger = logging.getLogger(__name__)

def get_ai_provider() -> AIProvider:
    provider_name = os.getenv("AI_PROVIDER", "rule_based").lower().strip()

    if provider_name == "gemini":
        gemini_key = os.getenv("GEMINI_API_KEY", "").strip()
        if gemini_key:
            logger.info("Using Gemini AI Provider.")
            return GeminiProvider(api_key=gemini_key)
        else:
            logger.warning("AI_PROVIDER is set to gemini but GEMINI_API_KEY is missing. Falling back to rule_based provider.")

    elif provider_name == "openai":
        openai_key = os.getenv("OPENAI_API_KEY", "").strip()
        if openai_key:
            logger.info("Using OpenAI Provider.")
            return OpenAIProvider(api_key=openai_key)
        else:
            logger.warning("AI_PROVIDER is set to openai but OPENAI_API_KEY is missing. Falling back to rule_based provider.")

    elif provider_name == "ollama":
        base_url = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434").strip()
        model = os.getenv("OLLAMA_MODEL", "qwen2.5:3b").strip()
        logger.info(f"Using local Ollama Provider ({model} at {base_url}).")
        return OllamaProvider(base_url=base_url, model=model)

    logger.info("Using RuleBasedFallbackProvider (Offline NLP Engine).")
    return RuleBasedFallbackProvider()
