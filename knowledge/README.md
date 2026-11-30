# Ask Mavrii knowledge base

Drop your Markdown files in this directory. The backend indexes every
`.md` / `.markdown` file here on startup, and re-indexes on the next restart
when a file changes.

Suggested files (already scaffolded):

- `about.md`
- `skills.md`
- `projects.md`
- `background.md`
- `experience.md`
- `goals.md`
- `faq.md`

## Rules

- Write facts only. The assistant is instructed to answer from these files
  and to say when something is not covered.
- Keep one topic per heading. The indexer splits by heading, so a clear
  hierarchy gives better retrieval.
- Put project links as full URLs, e.g.
  `https://github.com/mavrii-dev/AURA`. The assistant may only link to URLs
  that appear here.
- HTML comments are ignored, so the `<!-- TODO -->` scaffolding below is
  safe to leave in place until you replace it.
- `README.md`, `system_prompt.md`, and files or folders starting with `_` are never indexed. The runtime prompt is in `backend/app/prompts.py`.
- Re-index while the server is running:
  `curl -X POST http://127.0.0.1:8000/api/ingest` (add
  `-H "x-ingest-token: ..."` when `INGEST_TOKEN` is set).

Restarting the backend also picks up changes automatically.
