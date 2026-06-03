# BARBARIAN NEXT

An award-grade, motion-first digital experience — a single cinematic scroll that
dramatizes the ethos **"We exist to find a better way."** Built as a
next-generation reimagining of a creative + innovation studio for the
intelligence age.

> Content is *inspired by* publicly stated positioning, history and service
> philosophy. No layouts, components, assets or styling are copied — every
> interaction here is original.

## Tech stack

- **React 19** + **TypeScript** + **Vite 7**
- **Tailwind CSS v4** (CSS-first design tokens via `@theme`) — warm **light "paper" theme**
- **GSAP 3** + **@gsap/react** (`useGSAP`) with the full free plugin suite:
  **ScrollTrigger · ScrollSmoother · SplitText · ScrambleText · DrawSVG**

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle
npm run preview  # preview the production build
```

> Note: if your project path contains an `&` (as in `r&D`), npm's PowerShell
> shims can mis-parse the path. Invoke binaries directly, e.g.
> `node ".\node_modules\vite\bin\vite.js" build`.

## Architecture

```
src/
├─ gsap/gsap.config.ts        # Single plugin registration + global defaults/eases
├─ hooks/                     # Reusable animation hooks
│  ├─ useReducedMotion.ts     #   reactive prefers-reduced-motion
│  ├─ useParallax.ts          #   generic scroll-linked parallax
│  └─ useScrollProgress.ts    #   document scroll progress (0..1)
├─ components/
│  ├─ ui/                     # Reusable motion primitives
│  │  ├─ SplitText.tsx        #   mask-based char/word/line reveal (no premium plugin)
│  │  ├─ MagneticButton.tsx   #   pointer-magnetic CTA
│  │  ├─ AmbientField.tsx     #   drifting light-orb field
│  │  └─ RevealOnScroll.tsx   #   declarative fade/rise on enter
│  ├─ layout/                 # Preloader, Nav, ProgressRail, Grain, CursorGlow
│  └─ sections/               # The seven acts (see below)
├─ data/content.ts            # All copy & data (single source of truth)
├─ lib/utils.ts               # cn / clamp / lerp / mapRange
└─ App.tsx                    # Composition + entrance orchestration + ST refresh
```

### The seven sections → GSAP technique

| # | Section | Signature motion |
|---|---------|------------------|
| 1 | Immersive Hero | Master timeline entrance · letter-by-letter kinetic type · layered parallax depth |
| 2 | We Exist To Find A Better Way | Pinned, scrubbed cross-fading manifesto |
| 3 | Strategy · Storytelling · Design · Technology | Pinned 3D perspective card morph · snap · sequential reveals |
| 4 | Work Showcase | Horizontal pinned gallery · scrub · snap · `containerAnimation` parallax |
| 5 | Evolution Timeline | Pinned scrubbed milestones · animated data-viz · era color shifts |
| 6 | AI Futures | Living gradient mesh · particles · pointer spotlight · scroll-linked hue wash |
| 7 | Final Reveal | Massive word-by-word kinetic close · scrubbed scale |

## GSAP techniques used

Timeline orchestration · ScrollTrigger · scrub · pin · snap · stagger ·
`gsap.matchMedia()` · `useGSAP` (scoped contexts) · parallax ·
horizontal scrolling · `containerAnimation` · text reveals · section
transitions · kinetic typography · `quickTo` micro-interactions.

**Advanced plugins**
- **ScrollSmoother** — inertia smooth-scroll + `data-speed` parallax (App-level rig).
- **SplitText** — masked line/word/char reveals (`SplitText` component).
- **ScrambleText** — "decode" reveal on the hero eyebrow.
- **DrawSVG** — the evolution timeline rail draws itself on scroll.
- **Scroll-velocity skew** — `[data-skew]` display elements shear with scroll speed.
- **Velocity-reactive marquee** — `Marquee` strip surges/flips direction with scroll velocity (kinetic interlude band).
- **Count-up figures** — `Counter` animates numbers on scroll-enter (stats band).
- **Pointer 3D tilt** — `TiltCard` tilts toward the cursor (AI capability cards).

## Theme

A warm light "paper" canvas (`--color-ink` = paper, `--color-bone` = ink) with a
retuned plasma accent spectrum. Two moments stay intentionally **dark** for
contrast and drama: the preloader curtain (a dark→light reveal) and the
immersive **AI Futures** section.

## Accessibility & performance

- **`prefers-reduced-motion`** is respected everywhere — animated sections render
  clean, static fallbacks instead of motion.
- **`gsap.matchMedia()`** gates heavy choreography (e.g. the horizontal gallery)
  to desktop; mobile gets a vertical layout.
- Custom cursor only activates on fine-pointer, motion-OK devices.
- Transforms/opacity-only animations, GPU hints (`will-change`/`translateZ`),
  and a single registration point keep things smooth.
- ScrollTrigger is refreshed after fonts/layout settle so every pin measures
  correctly.

## Design language

Void-black canvas, warm "bone" type, a plasma accent spectrum
(violet → cyan → ember → acid), film grain and tight-tracked grotesk display
type — premium and minimal like Apple/Linear, kinetic like Active Theory.
