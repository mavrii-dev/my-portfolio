# mavrii.dev

Personal portfolio for **Mavrii** — an AI/ML enthusiast and builder learning in public.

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

## Environment

The canonical URL is resolved in `src/lib/site-url.ts`:

- `NEXT_PUBLIC_SITE_URL` — set this to the public origin in production.
- Otherwise the Vercel production URL is used when available.
- Falls back to `http://localhost:3000` locally.

No other environment variables are required.

## Project structure

```
src/
  app/            # layout, page, metadata routes, 404
  assets/         # mascot images
  components/     # sections and UI
  data/           # projects and experiments
  lib/            # site config, URL helpers, utils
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
