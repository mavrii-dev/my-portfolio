"""ChromaDB persistence layer.

Chroma is a synchronous library, so every call is executed in a worker
thread to keep the FastAPI event loop responsive.
"""

from __future__ import annotations

import asyncio
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import chromadb
from chromadb.config import Settings as ChromaSettings


@dataclass
class Hit:
    """A retrieved passage with its distance score."""

    text: str
    source: str
    heading: str
    score: float


class ChromaStore:
    """A persistent Chroma collection of embedded knowledge chunks."""

    def __init__(self, path: Path, collection: str) -> None:
        self._path = path
        self._collection_name = collection
        self._client = chromadb.PersistentClient(
            path=str(path),
            settings=ChromaSettings(anonymized_telemetry=False, allow_reset=True),
        )
        self._collection = self._client.get_or_create_collection(
            name=collection,
            metadata={"hnsw:space": "cosine"},
        )

    def count(self) -> int:
        return int(self._collection.count())

    def reset(self) -> None:
        """Drop and recreate the collection."""
        try:
            self._client.delete_collection(self._collection_name)
        except Exception:  # noqa: BLE001 - collection may not exist yet
            pass
        self._collection = self._client.get_or_create_collection(
            name=self._collection_name,
            metadata={"hnsw:space": "cosine"},
        )

    def upsert(
        self,
        ids: list[str],
        embeddings: list[list[float]],
        documents: list[str],
        metadatas: list[dict[str, Any]],
    ) -> None:
        if not ids:
            return
        self._collection.upsert(
            ids=ids,
            embeddings=embeddings,
            documents=documents,
            metadatas=metadatas,
        )

    def query(self, embedding: list[float], top_k: int) -> list[Hit]:
        if self.count() == 0:
            return []
        result = self._collection.query(
            query_embeddings=[embedding],
            n_results=top_k,
            include=["documents", "metadatas", "distances"],
        )
        documents = (result.get("documents") or [[]])[0]
        metadatas = (result.get("metadatas") or [[]])[0]
        distances = (result.get("distances") or [[]])[0]

        hits: list[Hit] = []
        for index, document in enumerate(documents):
            metadata = metadatas[index] if index < len(metadatas) else {}
            distance = distances[index] if index < len(distances) else 0.0
            hits.append(
                Hit(
                    text=document or "",
                    source=str(metadata.get("source", "")),
                    heading=str(metadata.get("heading", "")),
                    score=round(float(distance), 4),
                )
            )
        return hits

    # --- async wrappers -------------------------------------------------

    async def acount(self) -> int:
        return await asyncio.to_thread(self.count)

    async def areset(self) -> None:
        await asyncio.to_thread(self.reset)

    async def aupsert(
        self,
        ids: list[str],
        embeddings: list[list[float]],
        documents: list[str],
        metadatas: list[dict[str, Any]],
    ) -> None:
        await asyncio.to_thread(
            self.upsert, ids, embeddings, documents, metadatas
        )

    async def aquery(self, embedding: list[float], top_k: int) -> list[Hit]:
        return await asyncio.to_thread(self.query, embedding, top_k)
