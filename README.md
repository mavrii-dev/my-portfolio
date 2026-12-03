# mavrii.dev

Personal portfolio for **Mavrii** — an AI engineer building agents and tools in Python.

The site is a single-page portfolio built around a custom mascot, editorial typography, and a warm paper-and-ink palette. It covers selected work, a lab of experiments, a short about section, the tools I actually use, and a contact block.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) for entrance and scroll animations
- [next-themes](https://github.com/pacocoursey/next-themes) for light/dark mode
- [lucide-react](https://lucide.dev) for icons

## Features

- Responsive single-page layout with sticky navigation and active-section tracking
- Custom mascot illustrations with parallax and speech bubbles
- Light/dark themes with a circular view-transition toggle and system preference support
- Hand-drawn SVG visuals for every project (no stock imagery)
- Scroll-reveal animations that respect `prefers-reduced-motion`
- Accessible mobile menu (focus management, Escape to close, scroll lock)
- SEO metadata, Open Graph image, JSON-LD `Person`, sitemap, robots, and a custom 404
- **Ask Mavrii** — a streaming RAG chat assistant grounded in a Markdown knowledge base, with English / Simplified Chinese support, suggested questions, session history, and Markdown answers
- Content lives in typed data files, so adding a project or experiment is a small edit

## Getting started

Requires Node.js `>=20.9.0`.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler with no emit |

## Ask Mavrii (RAG assistant)

The chat assistant is a separate FastAPI service in `backend/`. It uses:

- **Groq** for streaming chat completions
- **Cohere** for multilingual embeddings
- **ChromaDB** for the local vector store
- A hand-written retrieval pipeline (no LangChain)

### 1. Add your knowledge

Edit the Markdown files in [`backend/knowledge/`](./backend/knowledge):

```
backend/knowledge/
  about.md
  skills.md
  projects.md
  background.md
  experience.md
  achievements.md
  interests.md
  goals.md
  faq.md
```

Facts only, and keep full project URLs in the files if you want the assistant to link them. `backend/knowledge/README.md`, `backend/knowledge/system_prompt.md`, files starting with `_`, and nested drafts are not indexed. Files containing only a TODO comment are skipped until you fill them. `system_prompt.md` is kept as documentation; the runtime instructions live in `backend/app/prompts.py`.

The backend indexes the directory on startup and re-indexes when it restarts after a file changes. To re-index while it is running:

```bash
curl -X POST http://127.0.0.1:8000/api/ingest
```

### 2. Configure API keys

Copy the example env file and fill in both keys:

```bash
cp backend/.env.example backend/.env
```

`backend/.env`:

```dotenv
GROQ_API_KEY=your_groq_key
COHERE_API_KEY=your_cohere_key
GROQ_MODEL=openai/gpt-oss-120b
COHERE_MODEL=embed-multilingual-v3.0
INGEST_TOKEN=choose-a-token-for-production
```

Keys are read only by FastAPI. They are never sent to the browser, and the Next.js route at `src/app/api/chat/route.ts` only proxies the request.

### 3. Run both services

```bash
# terminal 1 — API
cd backend
uv venv --python 3.13 .venv
uv pip install --python .venv/bin/python -r requirements.txt
.venv/bin/uvicorn app.main:app --reload --port 8000

# terminal 2 — site
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and use the **Ask Mavrii** button in the bottom-right corner. Use the language toggle inside the chat header (or the site header) to switch between English and Simplified Chinese.

For production, deploy the FastAPI service somewhere persistent with a writable disk for `backend/.chroma`, then set `CHAT_API_URL` on the Next.js host to its public URL. The browser still calls the same-origin `/api/chat` route, so FastAPI does not need to be publicly exposed to browsers. If you call FastAPI directly, add your site origin to `CORS_ORIGINS`.

Run the backend tests with:

```bash
cd backend
.venv/bin/python -m pytest -q
```

## Environment

The canonical URL is resolved in `src/lib/site-url.ts`:

- `NEXT_PUBLIC_SITE_URL` — set this to the public origin in production.
- Otherwise the Vercel production URL is used when available.
- Falls back to `http://localhost:3000` locally.

Ask Mavrii adds one optional, server-only variable:

- `CHAT_API_URL` — base URL of the FastAPI service. Defaults to `http://127.0.0.1:8000`.

## Project structure

```
src/
  app/            # layout, page, metadata routes, 404, /api/chat proxy
  assets/         # mascot images
  components/     # sections and UI, including Ask Mavrii
  data/           # projects and experiments
  lib/            # site config, URL helpers, utils
backend/
  app/            # FastAPI app, RAG pipeline, chunking, embeddings, LLM
  tests/          # backend tests
knowledge/        # Markdown source of truth for Ask Mavrii
public/
  og.png          # Open Graph image
```

### Editing content

- Identity, links, email, and nav: `src/lib/site.ts`
- Projects and experiments: `src/data/projects.ts`
- Section copy: the matching component in `src/components/`
- Project glyphs: `src/components/project-visual.tsx`

## Deployment

The site deploys cleanly to Vercel or any platform that supports Next.js. Set `NEXT_PUBLIC_SITE_URL` to the production origin so metadata, the sitemap, and JSON-LD point at the right place.

```bash
npm run build
npm run start
```

## Notes

All project descriptions are based on real repositories. There are no fabricated metrics, testimonials, or demo links.
