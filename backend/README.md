# Ask Mavrii API

FastAPI service for the portfolio's RAG assistant. It uses Groq for chat,
Cohere for multilingual embeddings, and a persistent ChromaDB collection.
The retrieval pipeline is implemented directly, without LangChain.

## Setup

```bash
cd backend
uv venv --python 3.13 .venv
uv pip install --python .venv/bin/python -r requirements.txt
cp .env.example .env
```

Fill `GROQ_API_KEY` and `COHERE_API_KEY` in `.env`. The knowledge directory
defaults to `../knowledge`; the Chroma database defaults to `.chroma/`.

```bash
.venv/bin/uvicorn app.main:app --reload --port 8000
```

## Endpoints

- `GET /api/health` — readiness, configured providers, indexed chunks
- `POST /api/chat` — body `{"message", "history", "locale"}`, responds with
  server-sent events (`token`, `done`, `error`)
- `POST /api/ingest` — rebuild the index; send `x-ingest-token` when
  `INGEST_TOKEN` is set

## Tests

```bash
.venv/bin/python -m pytest -q
```
