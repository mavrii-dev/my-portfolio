"""Runtime configuration for the Ask Mavrii backend.

Every secret is read from the environment and never leaves the server.
"""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

# The backend directory is the parent of this package. It is the project root
# both locally and inside the deployed function bundle, so every default path
# is derived from it instead of from the repository root.
BACKEND_DIR = Path(__file__).resolve().parents[1]
load_dotenv(BACKEND_DIR / ".env")


def _env(name: str, default: str = "") -> str:
    value = os.environ.get(name)
    return value.strip() if value else default


def _env_int(name: str, default: int) -> int:
    raw = os.environ.get(name)
    if not raw or not raw.strip().isdigit():
        return default
    return int(raw.strip())


def _env_path(name: str, default: Path) -> Path:
    raw = os.environ.get(name)
    return Path(raw).expanduser() if raw and raw.strip() else default


def _env_float(name: str, default: float) -> float:
    raw = os.environ.get(name)
    if not raw or not raw.strip():
        return default
    try:
        return float(raw.strip())
    except ValueError:
        return default


@dataclass(frozen=True)
class Settings:
    """Immutable snapshot of the process configuration."""

    groq_api_key: str
    cohere_api_key: str
    groq_base_url: str
    cohere_base_url: str
    groq_model: str
    cohere_model: str
    knowledge_dir: Path
    chroma_path: Path
    chroma_collection: str
    top_k: int
    max_distance: float
    max_chunk_chars: int
    chunk_overlap: int
    max_history_turns: int
    cors_origins: list[str]
    ingest_token: str
    chat_api_token: str = ""

    @property
    def groq_configured(self) -> bool:
        return bool(self.groq_api_key)

    @property
    def cohere_configured(self) -> bool:
        return bool(self.cohere_api_key)

    @property
    def ready(self) -> bool:
        return self.groq_configured and self.cohere_configured


def load_settings() -> Settings:
    """Build settings from environment variables."""
    knowledge_dir = _env_path("KNOWLEDGE_DIR", BACKEND_DIR / "knowledge")
    chroma_path = _env_path("CHROMA_PATH", BACKEND_DIR / ".chroma")

    origins = [
        origin.strip()
        for origin in _env(
            "CORS_ORIGINS",
            "http://localhost:3000,http://127.0.0.1:3000,https://mavrii.vercel.app",
        ).split(",")
        if origin.strip()
    ]

    return Settings(
        groq_api_key=_env("GROQ_API_KEY"),
        cohere_api_key=_env("COHERE_API_KEY"),
        groq_base_url=_env(
            "GROQ_BASE_URL", "https://api.groq.com/openai/v1"
        ).rstrip("/"),
        cohere_base_url=_env(
            "COHERE_BASE_URL", "https://api.cohere.com/v1"
        ).rstrip("/"),
        groq_model=_env("GROQ_MODEL", "openai/gpt-oss-120b"),
        cohere_model=_env("COHERE_MODEL", "embed-multilingual-v3.0"),
        knowledge_dir=knowledge_dir,
        chroma_path=chroma_path,
        chroma_collection=_env("CHROMA_COLLECTION", "mavrii_knowledge"),
        top_k=_env_int("RAG_TOP_K", 5),
        max_distance=_env_float("RAG_MAX_DISTANCE", 0.62),
        max_chunk_chars=_env_int("MAX_CHUNK_CHARS", 1200),
        chunk_overlap=_env_int("CHUNK_OVERLAP", 150),
        max_history_turns=_env_int("MAX_HISTORY_TURNS", 12),
        cors_origins=origins,
        ingest_token=_env("INGEST_TOKEN"),
        chat_api_token=_env("CHAT_API_TOKEN"),
    )
