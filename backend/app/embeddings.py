"""Cohere embedding client.

Only the pieces of the Cohere HTTP API that the RAG pipeline needs are
implemented here, so no SDK is required.
"""

from __future__ import annotations

from typing import Literal

import httpx

InputType = Literal["search_document", "search_query", "classification", "clustering"]


class CohereError(RuntimeError):
    """Raised when the Cohere API rejects or fails a request."""


class CohereEmbedder:
    """Thin async wrapper around the Cohere embed endpoint."""

    def __init__(
        self,
        api_key: str,
        model: str = "embed-multilingual-v3.0",
        base_url: str = "https://api.cohere.com/v1",
        timeout: float = 60.0,
    ) -> None:
        self._api_key = api_key
        self._model = model
        self._embed_url = f"{base_url.rstrip('/')}/embed"
        self._timeout = timeout

    async def embed(
        self, texts: list[str], input_type: InputType = "search_document"
    ) -> list[list[float]]:
        """Embed a batch of texts, preserving order."""
        if not texts:
            return []

        payload = {
            "model": self._model,
            "texts": texts,
            "input_type": input_type,
            "embedding_types": ["float"],
            "truncate": "END",
        }
        headers = {
            "Authorization": f"Bearer {self._api_key}",
            "Content-Type": "application/json",
        }

        async with httpx.AsyncClient(timeout=self._timeout) as client:
            response = await client.post(
                self._embed_url, json=payload, headers=headers
            )

        if response.status_code >= 400:
            raise CohereError(
                f"Cohere embed failed with {response.status_code}: "
                f"{response.text[:300]}"
            )

        data = response.json()
        embeddings = data.get("embeddings")

        # v3 models nest the vectors under "float", v2 models return a list.
        if isinstance(embeddings, dict):
            vectors = embeddings.get("float") or []
        elif isinstance(embeddings, list):
            vectors = embeddings
        else:
            vectors = []

        if len(vectors) != len(texts):
            raise CohereError(
                f"Cohere returned {len(vectors)} embeddings for {len(texts)} texts"
            )

        return vectors
