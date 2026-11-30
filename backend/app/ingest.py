"""Knowledge directory synchronisation for the Ask Mavrii backend."""

from __future__ import annotations

import hashlib
import json
import logging
from pathlib import Path
from typing import Any

from app.chunking import collect_markdown_files
from app.config import Settings
from app.rag import IngestReport, RagPipeline

logger = logging.getLogger(__name__)


def knowledge_fingerprint(directory: Path) -> dict[str, str]:
    """Hash every markdown file so restarts only re-embed changed content."""
    fingerprint: dict[str, str] = {}
    for path in collect_markdown_files(directory):
        try:
            digest = hashlib.sha256(path.read_bytes()).hexdigest()
        except OSError as error:
            logger.warning("Could not read %s: %s", path, error)
            continue
        try:
            key = str(path.relative_to(directory))
        except ValueError:
            key = path.name
        fingerprint[key] = digest
    return fingerprint


def manifest_path(settings: Settings) -> Path:
    return settings.chroma_path / "knowledge-manifest.json"


def read_manifest(settings: Settings) -> dict[str, str]:
    path = manifest_path(settings)
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}
    return data if isinstance(data, dict) else {}


def write_manifest(settings: Settings, fingerprint: dict[str, str]) -> None:
    path = manifest_path(settings)
    path.parent.mkdir(parents=True, exist_ok=True)
    payload: dict[str, Any] = fingerprint
    path.write_text(
        json.dumps(payload, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )


def knowledge_manifest(settings: Settings) -> dict[str, str]:
    manifest = knowledge_fingerprint(settings.knowledge_dir)
    manifest["__embedding_model__"] = settings.cohere_model
    manifest["__chunking__"] = (
        f"{settings.max_chunk_chars}:{settings.chunk_overlap}"
    )
    return manifest


def knowledge_changed(settings: Settings) -> bool:
    return knowledge_manifest(settings) != read_manifest(settings)


async def sync_knowledge(
    pipeline: RagPipeline,
    settings: Settings,
    *,
    force: bool = False,
) -> IngestReport | None:
    """Ingest the knowledge directory when its contents changed."""
    files = collect_markdown_files(settings.knowledge_dir)
    if not files:
        logger.warning(
            "No markdown files found in %s", settings.knowledge_dir
        )
        return None

    current = knowledge_manifest(settings)
    count = await pipeline.store.acount()

    if not force and count > 0 and current == read_manifest(settings):
        logger.info("Knowledge unchanged (%s chunks indexed)", count)
        return None

    report = await pipeline.reset_and_ingest(settings.knowledge_dir)
    write_manifest(settings, current)
    logger.info(
        "Ingested %s chunks from %s files", report.chunks, report.files
    )
    return report
