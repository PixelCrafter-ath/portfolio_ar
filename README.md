# Atharva Randive — Developer Portfolio

Cinematic black-and-red brutalist editorial portfolio for **Atharva Randive** — Backend Developer & Software Engineer based in Kolhapur, Maharashtra, India.

Built strictly with **HTML5**, **Vanilla JavaScript (ES6+ modules)**, **CSS3**, **Vite**, **GSAP + ScrollTrigger**, **Lenis**, and **Lucide Icons** — zero UI frameworks, zero CSS utility frameworks.

## Features

- **Layered Editorial Hero:** Full-viewport `100svh` composition combining oversized `PORTFOLIO` gradient backdrop (`Anton`), optimized transparent monochrome portrait (`WebP` with `PNG` fallback, directional crimson rim lighting & bottom fade), left intro stack, sharp `VIEW WORK ↗` CTA, and secondary vertical milestones (`07` Hackathon Wins, `101+` LeetCode, `8.5` CGPA).
- **Cinematic Opening Sequence (`0.0–2.6s`):** Progressive no-FOUC GSAP assembly timeline with temporary blueprint alignment guides, per-letter `PORTFOLIO` clip masks, portrait bottom-to-top reveal, overflow-masked text entrances, and `prefers-reduced-motion` safety.
- **Interactive Multi-Agent Cursor Simulation (`AgentManager`):** Contained strictly within the Hero section (`position: absolute`, `overflow: hidden`, Hero-relative coordinates). 12 independent Figma-style collaborative cursors (`Frontend`, `Backend`, `Designer`, `Architect`, `Database`, `DevOps`, `Security`, `Testing`, `Research`, `Writer`, `Reviewer`, `Engineer`) smoothly fade out and suspend between `20%` and `70%` Hero scroll, resume on return without replaying the opening sequence, and never appear over About, Selected Work, Contact, or Footer.
  > **Note:** All agents are pure frontend animations with no external AI APIs or real clicks.
- **Hero Agent Control Bar:** Compact capsule anchored at the bottom center of the Hero (fades out with the agents) featuring a live status dot, dynamic count (`12 AGENTS LIVE` / `4 LIVE` on mobile), `AGENTS ON / OFF` toggle, red `PAUSE / RESUME` button, `localStorage` persistence, `Escape` + keyboard accessibility, and an expandable `SIMULATED AGENTS` live activity drawer.
- **Selected Work & About Sections:** Open two-column editorial project index (`NODIQ-X`, `HACKATHON BUDDY`, `MYPROCTOR.AI`, `PARAKH AI`) with verified GitHub links, sticky `BUILD. TEST. SHIP.` mantra, ScrollTrigger numeric counters (`07.`, `101+`, `8.5`), achievements (`7x Hackathon Winner`, `All India Rank 52 — Polaris School`), and zero-bar technical skills matrix.
- **Premium Scroll Experience:** Desktop Lenis smooth scrolling synchronized to GSAP via a single shared `gsap.ticker` loop (native mobile scroll preserved), differential hero parallax, top `2px` scroll progress indicator, expanding hairline separators, and viewport-line active nav tracking.
- **Contact & Footer:** Hairline directory with verified email (copy button + clipboard fallback), phone (`tel:` + copy button), GitHub, LinkedIn, conditional PDF resume probe (hidden until a real PDF exists), solid crimson `HAVE AN IDEA? LET'S TALK. ↗` panel, dynamic copyright year, and smooth `Back to Top`.

## Architecture

```text
public/
  favicon.svg           # Custom circular AR. monogram icon
  images/
    atharva.webp        # Optimized transparent RGBA portrait (52 KB)
    atharva.png         # Lossless PNG fallback (814x1066)
    og-preview.jpg      # 1200x630 Open Graph / Twitter Card preview
  projects/             # Optional project screenshots
  resume/               # Drop atharva-randive-resume.pdf here to enable download
  fonts/                # Optional self-hosted .woff2 fonts

src/
  data/
    portfolio.js        # Single source of truth for all content, links & agents
  scripts/
    animations.js       # Opening timeline, ScrollTrigger reveals & parallax
    agents.js           # Modular AgentManager class & editing effects
    scroll.js           # Lenis + GSAP shared ticker loop & anchor navigation
    navigation.js       # rAF viewport-line active section tracking
    counters.js         # One-shot ScrollTrigger numeric counters
  styles/
    variables.css       # Design tokens, fluid scale, contrast & z-index layers
    global.css          # Reset, typography, floating nav & scroll progress bar
    hero.css            # 3-layer hero composition & no-FOUC rules
    projects.css        # Open two-column Selected Work index
    about.css           # Asymmetric About, sticky mantra & zero-bar skills
    contact.css         # Two-column Contact, crimson CTA panel & footer
    agents.css          # Figma cursors, overlays, control bar & activity panel
    responsive.css      # Breakpoints (1920px -> 320px), safe-area & reduced motion
  main.js               # Entry point wiring data, UI, icons, motion & cleanup

index.html
vercel.json
PROJECT_CONTEXT.md
```

## Animation System Summary

1. **No-FOUC & Fail-Open Safety:** An inline `<head>` script sets `html.anim-pending` only when `prefers-reduced-motion` is not enabled. If JavaScript fails, all content remains visible.
2. **Synchronized Opening Hooks:** `animations.js` emits named `OPENING_LABELS` (`boot` → `backdrop:in` → `portrait:in` → `intro:in` → `details:in` → `chrome:in` → `ready`) consumed directly by `AgentManager.setOpeningPhase()`.
3. **Single Shared Scroll Loop:** Lenis updates `ScrollTrigger.update()` inside `gsap.ticker`, eliminating dual-`rAF` jitter. Mobile/touch and reduced-motion users keep native browser scrolling.
4. **Performance Safeguards:** Only GPU-friendly `transform`, `opacity`, and `clip-path` are animated; `visibilitychange` pauses all agent tweens/timers when tabs are hidden; `pagehide` tears down listeners, Lenis, and GSAP contexts cleanly.

## Local Development

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## Updating Content

Edit [src/data/portfolio.js](src/data/portfolio.js) to update:
- Personal info, stats, bio, achievements, and skills
- Project entries, stacks, `repoUrl`, `liveUrl`, and optional `image` paths (in `public/projects/`)
- Contact details (email, phone, GitHub, LinkedIn)
- Simulated agent names, colors, targets, and writable micro labels

To enable the **Download Resume** row automatically, place your PDF at:
```text
public/resume/atharva-randive-resume.pdf
```

## Deployment (Vercel)

This project ships with [vercel.json](vercel.json) configured for Vite (`dist/` output, security headers, and immutable static asset caching).

### Option A — GitHub + Vercel Dashboard (Recommended)
1. Push this repository to GitHub.
2. Import the repository at https://vercel.com/new.
3. Keep default settings (Framework: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
4. Click **Deploy**.

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

## Pre-Publish Checklist (Optional Assets)

- [x] Add `public/resume/atharva-randive-resume.pdf` to activate the resume download row.
- [ ] Add project screenshots to `public/projects/` and set `image` paths in `src/data/portfolio.js` (optional).
- [ ] Add `repoUrl` / `liveUrl` for `PARAKH AI` or live deployment URLs once published.
- [ ] Add `<link rel="canonical" href="https://your-domain.vercel.app/" />` and full absolute `og:image` / `twitter:image` URLs in `index.html` after your final domain is live.
