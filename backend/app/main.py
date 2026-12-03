"""FastAPI application for the Ask Mavrii assistant."""

from __future__ import annotations

import asyncio
import json
import logging
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from typing import Any, Literal

from fastapi import FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse
from pydantic import BaseModel, Field, field_validator

from app.chunking import collect_markdown_files
from app.config import Settings, load_settings
from app.ingest import sync_knowledge
from app.rag import RagPipeline, build_pipeline

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)
logger = logging.getLogger("ask-mavrii")


class HistoryTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=4000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    history: list[HistoryTurn] = Field(default_factory=list, max_length=20)
    locale: Literal["en", "zh"] = "en"

    @field_validator("message")
    @classmethod
    def message_not_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("message cannot be blank")
        return cleaned


def sse(payload: dict[str, Any]) -> str:
    return f"data: {json.dumps(payload, ensure_ascii=False)}\n\n"


def create_app(settings: Settings | None = None) -> FastAPI:
    config = settings or load_settings()

    @asynccontextmanager
    async def lifespan(app: FastAPI) -> AsyncIterator[None]:
        app.state.settings = config
        app.state.pipeline = None

        if not config.ready:
            logger.warning(
                "Groq or Cohere is not configured; /api/chat will return 503"
            )
        else:
            try:
                pipeline = build_pipeline(config)
                app.state.pipeline = pipeline
                await sync_knowledge(pipeline, config)
            except Exception:
                logger.exception("Could not initialise the RAG pipeline")

        yield

    app = FastAPI(
        title="Ask Mavrii",
        version="1.0.0",
        description="RAG chat over Mavrii's personal knowledge base.",
        lifespan=lifespan,
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=config.cors_origins,
        allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["content-type", "x-ingest-token"],
        expose_headers=["content-type"],
    )

    def pipeline_or_503(request: Request) -> RagPipeline:
        pipeline = getattr(request.app.state, "pipeline", None)
        if pipeline is None:
            detail = (
                "The assistant is not configured yet."
                if not config.ready
                else "The assistant is starting up."
            )
            raise HTTPException(status_code=503, detail=detail)
        return pipeline

    @app.get("/")
    def root() -> dict[str, str]:
        return {
            "name": "Ask Mavrii",
            "docs": "/docs",
            "health": "/api/health",
        }

    @app.get("/api/health")
    async def health(request: Request) -> dict[str, Any]:
        pipeline = getattr(request.app.state, "pipeline", None)
        chunks = 0
        if pipeline is not None:
            try:
                chunks = await pipeline.store.acount()
            except Exception:
                logger.exception("Could not count Chroma documents")
        return {
            "status": "ok" if pipeline is not None else "unavailable",
            "ready": pipeline is not None,
            "groq_configured": config.groq_configured,
            "cohere_configured": config.cohere_configured,
            "knowledge_files": len(
                collect_markdown_files(config.knowledge_dir)
            ),
            "chunks": chunks,
            "chat_model": config.groq_model,
            "embedding_model": config.cohere_model,
        }

    @app.post("/api/chat")
    async def chat(
        payload: ChatRequest,
        request: Request,
        x_chat_token: str | None = Header(default=None),
    ) -> StreamingResponse:
        # When CHAT_API_TOKEN is set the endpoint is only reachable through the
        # site proxy, so a third party cannot spend the Groq/Cohere quota.
        if config.chat_api_token and x_chat_token != config.chat_api_token:
            raise HTTPException(status_code=401, detail="Invalid chat token.")
        pipeline = pipeline_or_503(request)
        history = [
            {"role": turn.role, "content": turn.content}
            for turn in payload.history
        ]

        async def event_stream() -> AsyncIterator[str]:
            try:
                messages, hits = await pipeline.prepare(
                    payload.message, history, payload.locale
                )
                async for token in pipeline.llm.stream(messages):
                    yield sse({"type": "token", "value": token})
                sources: list[dict[str, str]] = []
                seen: set[tuple[str, str]] = set()
                for hit in hits:
                    key = (hit.source, hit.heading)
                    if key in seen:
                        continue
                    seen.add(key)
                    sources.append(
                        {"source": hit.source, "heading": hit.heading}
                    )
                yield sse({"type": "done", "sources": sources})
            except asyncio.CancelledError:
                raise
            except Exception:
                logger.exception("Chat completion failed")
                yield sse(
                    {
                        "type": "error",
                        "message": "The assistant hit a problem. Try again.",
                    }
                )

        return StreamingResponse(
            event_stream(),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache, no-transform",
                "X-Accel-Buffering": "no",
            },
        )

    @app.post("/api/ingest")
    async def ingest(
        request: Request,
        force: bool = True,
        x_ingest_token: str | None = Header(default=None),
    ) -> JSONResponse:
        if config.ingest_token and x_ingest_token != config.ingest_token:
            raise HTTPException(status_code=401, detail="Invalid ingest token")
        pipeline = pipeline_or_503(request)
        report = await sync_knowledge(pipeline, config, force=force)
        if report is None:
            return JSONResponse(
                {
                    "status": "unchanged",
                    "chunks": await pipeline.store.acount(),
                }
            )
        return JSONResponse({"status": "ingested", **report.as_dict()})

    return app


app = create_app()
