from __future__ import annotations

from pathlib import Path
from typing import Any

import pytest
from fastapi.testclient import TestClient

import app.main as main
from app.config import Settings
from app.vectorstore import Hit


def make_settings(tmp_path: Path) -> Settings:
    return Settings(
        groq_api_key="test",
        cohere_api_key="test",
        groq_base_url="https://example.invalid",
        cohere_base_url="https://example.invalid",
        groq_model="test-model",
        cohere_model="test-embed",
        knowledge_dir=tmp_path / "knowledge",
        chroma_path=tmp_path / ".chroma",
        chroma_collection="test",
        top_k=3,
        max_distance=0.62,
        max_chunk_chars=1200,
        chunk_overlap=100,
        max_history_turns=6,
        cors_origins=["http://localhost:3000"],
        ingest_token="",
    )


class FakeStore:
    async def acount(self) -> int:
        return 2


class FakeLLM:
    async def stream(self, messages: list[dict[str, Any]], **_: Any):
        yield "AURA is "
        yield "a desktop agent."


class FakePipeline:
    def __init__(self) -> None:
        self.store = FakeStore()
        self.llm = FakeLLM()
        self.seen_history: list[dict[str, str]] = []

    async def prepare(self, question, history, locale):
        self.seen_history = history
        return (
            [{"role": "system", "content": locale}, {"role": "user", "content": question}],
            [Hit("AURA is a desktop agent.", "projects.md", "Projects > AURA", 0.2)],
        )


async def no_sync(*_: Any, **__: Any) -> None:
    return None


def test_chat_streams_sse_tokens_and_sources(tmp_path: Path, monkeypatch) -> None:
    settings = make_settings(tmp_path)
    pipeline = FakePipeline()
    monkeypatch.setattr(main, "build_pipeline", lambda _: pipeline)
    monkeypatch.setattr(main, "sync_knowledge", no_sync)

    with TestClient(main.create_app(settings)) as client:
        response = client.post(
            "/api/chat",
            json={
                "message": "What is AURA?",
                "locale": "en",
                "history": [
                    {"role": "user", "content": "Hi"},
                    {"role": "assistant", "content": "Hello"},
                ],
            },
        )

    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/event-stream")
    assert '"type": "token"' in response.text
    assert "a desktop agent." in response.text
    assert '"type": "done"' in response.text
    assert "projects.md" in response.text
    assert pipeline.seen_history == [
        {"role": "user", "content": "Hi"},
        {"role": "assistant", "content": "Hello"},
    ]


def test_health_reports_not_ready_without_keys(tmp_path: Path) -> None:
    settings = make_settings(tmp_path)
    settings = Settings(**{**settings.__dict__, "groq_api_key": "", "cohere_api_key": ""})
    with TestClient(main.create_app(settings)) as client:
        health = client.get("/api/health").json()
        chat = client.post("/api/chat", json={"message": "hello"})

    assert health["ready"] is False
    assert health["groq_configured"] is False
    assert chat.status_code == 503


def test_chat_rejects_blank_message(tmp_path: Path) -> None:
    settings = make_settings(tmp_path)
    with TestClient(main.create_app(settings)) as client:
        response = client.post("/api/chat", json={"message": "   "})
    assert response.status_code == 422


def test_chat_requires_proxy_token_when_configured(
    tmp_path: Path, monkeypatch
) -> None:
    settings = make_settings(tmp_path)
    settings = Settings(**{**settings.__dict__, "chat_api_token": "secret"})
    pipeline = FakePipeline()
    monkeypatch.setattr(main, "build_pipeline", lambda _: pipeline)
    monkeypatch.setattr(main, "sync_knowledge", no_sync)

    with TestClient(main.create_app(settings)) as client:
        denied = client.post("/api/chat", json={"message": "hello"})
        allowed = client.post(
            "/api/chat",
            json={"message": "hello"},
            headers={"x-chat-token": "secret"},
        )

    assert denied.status_code == 401
    assert allowed.status_code == 200


def test_ingest_requires_token(tmp_path: Path, monkeypatch) -> None:
    settings = make_settings(tmp_path)
    settings = Settings(**{**settings.__dict__, "ingest_token": "secret"})
    pipeline = FakePipeline()
    monkeypatch.setattr(main, "build_pipeline", lambda _: pipeline)
    monkeypatch.setattr(main, "sync_knowledge", no_sync)

    with TestClient(main.create_app(settings)) as client:
        denied = client.post("/api/ingest")
        allowed = client.post("/api/ingest", headers={"x-ingest-token": "secret"})

    assert denied.status_code == 401
    assert allowed.status_code == 200
