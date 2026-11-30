"""Groq chat client with server-sent-event streaming.

The OpenAI compatible Groq endpoint is used directly so that the streaming
tokens can be forwarded to the browser as they arrive.
"""

from __future__ import annotations

import json
from collections.abc import AsyncIterator
from typing import Any

import httpx


class GroqError(RuntimeError):
    """Raised when the Groq API rejects or fails a request."""


class GroqClient:
    """Streaming chat completions against Groq."""

    def __init__(
        self,
        api_key: str,
        model: str = "openai/gpt-oss-120b",
        base_url: str = "https://api.groq.com/openai/v1",
        timeout: float = 120.0,
    ) -> None:
        self._api_key = api_key
        self._model = model
        self._chat_url = f"{base_url.rstrip('/')}/chat/completions"
        self._timeout = timeout

    async def stream(
        self,
        messages: list[dict[str, Any]],
        temperature: float = 0.6,
        max_tokens: int = 900,
    ) -> AsyncIterator[str]:
        """Yield assistant text deltas as they are produced."""
        payload = {
            "model": self._model,
            "messages": messages,
            "stream": True,
            "temperature": temperature,
            "max_completion_tokens": max_tokens,
        }
        headers = {
            "Authorization": f"Bearer {self._api_key}",
            "Content-Type": "application/json",
        }

        async with httpx.AsyncClient(timeout=self._timeout) as client:
            async with client.stream(
                "POST", self._chat_url, json=payload, headers=headers
            ) as response:
                if response.status_code >= 400:
                    body = await response.aread()
                    raise GroqError(
                        f"Groq request failed with {response.status_code}: "
                        f"{body.decode('utf-8', 'replace')[:300]}"
                    )

                async for raw_line in response.aiter_lines():
                    if not raw_line:
                        continue
                    line = raw_line.strip()
                    if not line.startswith("data:"):
                        continue
                    data = line[len("data:") :].strip()
                    if data == "[DONE]":
                        break
                    try:
                        chunk = json.loads(data)
                    except json.JSONDecodeError:
                        continue
                    for choice in chunk.get("choices", []):
                        delta = choice.get("delta") or {}
                        content = delta.get("content")
                        if content:
                            yield content
