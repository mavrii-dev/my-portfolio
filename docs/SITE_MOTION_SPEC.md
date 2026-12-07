# Site Motion Spec — Mavrii Portfolio (Forest World)

> Written with the `site-motion-excellence-director` skill
> (`.agents/skills/site-motion-excellence-director/`) **before** implementation, and
> revised when the direction changed to a 3D scrollytelling forest.

## Context

- **Brand:** Mavrii — independent AI engineer (Ali). Builds agents, retrieval pipelines
  and developer tools, mostly in Python.
- **Site/repo:** `/home/ali/Documents/Portfolio` — Next.js 16 (App Router), React 19,
  Tailwind v4, GSAP + ScrollTrigger, Lenis, Three.js.
- **Page/route:** `/` is the 3D scrollytelling surface. `/projects`, `/projects/[id]`,
  `/about`, `/contact`, `/ask` keep the same world as an ambient backdrop.
- **Audience:** Hiring managers, technical collaborators, peers reading the source.
- **Primary user task:** Understand in seconds that this person ships real AI systems,
  then inspect the work and/or question it directly.
- **Surface:** Next.js site, Vercel target, bilingual EN / 中文.

## Direction decision (rev 2)

The first delivery of this redesign was a flat "agent console" — no 3D. It was rejected:
the brief was a 3D site, and the original metaphor (a forest that grows) was worth
keeping. Rev 2 therefore restores the forest and makes it **load-bearing**:

| Layer | What it is | What it does |
| --- | --- | --- |
| **The world** | One instanced forest, one sky, one light arc from morning to dusk | Carries the scroll narrative — the camera travels it |
| **The instrument** | AgentTrace hero object, Systems, Toolchain, AskCta, ContactBlock | Carries the product claims |

The two are composed together: the console is the instrument, the forest is the world
the instrument is standing in. The forest is not wallpaper — every camera framing is
chosen to say something, and every chapter of DOM copy lands on a specific view.

## First Read

In two seconds the visitor should understand:

- **What this is:** a portfolio for an AI engineer.
- **Who it is for:** people hiring or collaborating on AI systems.
- **Main product/object:** an agent console running a real LangGraph trace (AURA).
- **Primary action:** "Explore projects" / "Ask about my work".
- **Trust/proof signal:** the trace names real tools, real token counts, real files.

## Motion Thesis

- **Motion job:** make the claim "I build systems that grow" spatially true. The camera
  descends from a vista into the grove, down to the roots, up into the canopy, out
  through a clearing, and finally to the horizon at dusk — one continuous move that
  is the page's scroll.
- **Behavior keywords:** continuous, scrubbed, unhurried, one-directional, resolving.
- **What should feel more understandable because this moves:** the growth interlude —
  the forest literally fills out while "Every system starts as a single seed" reads.
- **What should feel more memorable because this moves:** the light arc. Morning to
  dusk is the page's clock, and it ends where the ask does.

## Still Frame Gate

- **Static first frame:** sky chapter — blue sky, sun halo, forest below, headline left,
  live agent console right. (`docs/qa/60-desktop-00-start.png`)
- **Hero object:** the AgentTrace console.
- **Supporting elements:** the forest, the chapter rail, the scroll hint.
- **What stays still:** all type, all panels, the console chrome.
- **What is removed:** nothing that carries meaning; the camera alone moves.
- **Pass:** yes — every chapter has a composed still frame, verified at
  1440x900, 390x844 and under `prefers-reduced-motion`.

## Motion Map — the camera journey

Motion name: **Forest journey** (scroll-driven, scrubbed, reversible).
Trigger: scroll position. Affected elements: camera position, camera target, fog
density, dusk factor, tree growth, `data-chapter` on `<html>`.

| # | Chapter | Section | Camera | Look at | Fog | Dusk | Growth |
|---|---|---|---|---|---|---|---|
| 01 | Sky | `ch-sky` | 0, 27, 62 | 0, 11, -32 | 0.0075 | 0.00 | 0.42 |
| — | Growth (interlude) | `ch-growth` | scrubbed | scrubbed | — | 0.00 | to 1.00 |
| 02 | Grove | `ch-grove` | 1.2, 3.4, 24 | 0, 6.6, -30 | 0.0125 | 0.08 | 1 |
| 03 | Roots | `ch-roots` | -2.4, 1.2, 13 | 1.8, 3.2, -18 | 0.016 | 0.22 | 1 |
| 04 | Canopy | `ch-canopy` | -1.5, 5, 5 | 6, 10.5, -14 | 0.0125 | 0.46 | 1 |
| 05 | Clearing | `ch-clearing` | 0, 4.2, -16 | 0, 7.2, -52 | 0.0145 | 0.74 | 1 |
| 06 | Horizon | `ch-horizon` | 0, 13, -30 | 0, 11.5, -86 | 0.009 | 1.00 | 1 |

Beat sequence:

1. **Setup** — vista from above the canopy, sun low-left, forest small below.
2. **Trigger** — the growth interlude pins; the forest grows from 0.42 to full while
   the seed line reads.
3. **Primary motion** — the camera descends into the grove, drops to the forest floor,
   tilts up into the canopy, and pushes out through a clearing.
4. **Secondary motion** — leaves drift, fireflies rise, canopies sway, the chapter
   rail advances.
5. **Hold** — the horizon chapter holds at dusk while the closing ask is read.
6. **Exit** — the light has fully turned; nothing loops back.

### Secondary motion maps

| Motion | Trigger | Duration / easing | Final resting state |
|---|---|---|---|
| AgentTrace run | page load | 6 steps, ~240 ms per row, expo-out | all rows visible, "idle" |
| Masked line reveal | section enters | 1.05 s, `expo.out`, `once` | fully revealed |
| Panel reveal | section enters | 0.9 s, `power3.out`, 30 px rise | settled |
| Growth scrub | scroll through `ch-growth` | scrub 1 | text scales 0.94 to 1.08 and fades |
| Chapter rail | `data-chapter` change | CSS 240 ms | active chapter marked |
| Camera travel | scroll | scrub 1.1, `ease: none` | exact chapter framing |
| Pointer parallax | pointer move (fine pointers only) | lerp 0.05 | +/-0.9 units |

## Timing

- **Duration:** the journey is scroll-length, not time-length. Nothing auto-plays
  except the console run (once).
- **Delay:** 0 for reveals (`once: true`), console steps ~240 ms apart.
- **Stagger:** console rows only; DOM reveals are simultaneous per block.
- **Easing:** `expo.out` for reveals, `power3.out` for panels, `none` for the camera
  (scrubbed motion must be linear in scroll).
- **Interruption behavior:** fully reversible. Every scrubbed tween tracks scroll
  position, so reversing the scroll reverses the camera exactly. The console replay
  button resets the trace to zero rows and replays.
- **Loop behavior:** none. The journey resolves at dusk and stops.

## Runtime

- **Chosen runtime:** plain **Three.js** for the scene; **GSAP ScrollTrigger** for the
  scrubbed camera and the growth interlude; **CSS** for reveals, hovers and the
  chapter rail; **IntersectionObserver** for the reduced-motion cuts.
- **Why this runtime:** the scene needs instancing and a custom sky shader; React
  Three Fiber would add a reconciler over a scene that has no per-frame React state.
  GSAP is needed only for scrub, which CSS cannot do.
- **Fallback runtime:** if WebGL is unavailable the canvas element keeps its CSS sky
  gradient and the page reads as a normal, fully legible document.
- **Files touched:** `src/components/immersive/{world-canvas,scene-chapters,story,chapter-hud}.tsx`,
  `src/components/site-frame.tsx`, `src/app/globals.css`,
  `src/lib/ui-copy.ts`.
- **Assets:** none. All geometry is procedural; all textures are generated on a
  2D canvas at runtime; no downloads, no glTF.

## Reduced Motion — designed, not disabled

- **Behaviour:** an `IntersectionObserver` with a -45%/-45% root margin cuts hard
  from one chapter framing to the next. No tween, no scrub, no idle drift, no RAF
  loop, no pin spacers, no GSAP.
- **What stays visible:** every word, every panel, the forest at each chapter's
  composed framing, the chapter rail advancing.
- **What is removed:** camera travel, growth scrub, leaf drift, sway, fireflies,
  pointer parallax, all reveal transitions.
- **Static replacement:** the same six still frames, cut on scroll.
- **The page is not weaker without motion:** every chapter is verified as a composed
  still (`docs/qa/62-reduced-*.png`), and the copy — which is the substance of the
  page — never depended on the animation.

## Performance And Accessibility

- **Layout shift risk:** none. The canvas is `position: fixed`; no DOM size changes
  on scroll; the growth section's height is static.
- **Paint/composite risk:** the sky dome, ground plane and instanced meshes are static
  geometry; only the camera and a handful of instance matrices change per frame.
  No post-processing, no shadow maps, no `backdrop-filter` over the animated canvas.
- **Adaptive resolution:** device pixel ratio starts at 1.6 (desktop) / 1.35 (mobile)
  and steps down through 1, 0.72, 0.55, 0.4 when the 90-frame average frame time
  exceeds 45 ms. Beyond 90 ms the scene enters a degraded mode that renders on
  demand (scroll / pointer / resize) instead of every frame.
- **Autoplay/sound policy:** no autoplaying video, no sound.
- **Keyboard/focus impact:** the canvas is `aria-hidden`; the chapter rail is
  `aria-hidden` decoration; all 16 focus stops on the homepage carry a 2 px focus
  ring.
- **Pause/stop controls:** the console has a "Replay run" button; the journey is
  bound to scroll and stops when the tab is hidden.

## QA Proof

Required proof, and where it lives:

- desktop screenshot — `docs/qa/60-desktop-00..07-*.png`
- mobile screenshot — `docs/qa/61-mobile-00..07-*.png` (390x844, touch)
- reduced-motion screenshot — `docs/qa/62-reduced-00..07-*.png`
- chapter frames — `docs/qa/70-canopy-frame.png`, `71-clearing-frame.png`
- bilingual — `docs/qa/72-zh.png`
- sub-routes — `docs/qa/80-route*.png`, `81-ask-after-send.png`
- machine-readable journey log — `docs/qa/journey-verify.json`
- build/type/lint — see `docs/QA_REPORT.md`

Acceptance checks:

- [x] Motion has a clear job (the camera *is* the page's narrative).
- [x] The most important object is easiest to see (the console sits in the hero).
- [x] Text remains readable (verified at every chapter frame).
- [x] Controls do not move away from the user.
- [x] Mobile is intentionally composed (single column, reduced geometry, same journey).
- [x] Reduced motion preserves meaning (six composed still frames).
- [x] The result is brand-specific: a forest that grows is this person's metaphor,
      not a template.
