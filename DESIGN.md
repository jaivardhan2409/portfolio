# DESIGN.md — Portfolio Rebrand Design System & UX Architecture

## 1. Design Philosophy: Anti-Generic, Spatial & Tactile
This portfolio is a complete rebrand from zero. It explicitly rejects the typical AI-generated dark-purple-gradient SaaS template look. Instead, it combines:
- **Editorial Precision + Interactive Spatial Depth**: Clean Swiss-inspired typography, asymmetric bento layouts, and interactive kinetic surfaces.
- **Aceternity UI + Custom Motion Craft**: Selective use of Aceternity UI primitives (Spotlight, Bento Grid, Floating Dock, 3D Card, Tracing Beam, Text Generate / Flip Words) customized with our strict 70-30-10 color tokens.
- **Interactive 3D Cute Bot Companion**: A lightweight, interactive 3D cute robot character (React Three Fiber / Drei procedural 3D bot or Spline scene) that tracks cursor movement, reacts to hover/scroll/section state, and offers playful micro-interactions (wave, blink, antenna glow, status tooltip).

---

## 2. Color Theory: Strict 70 / 30 / 10 Rule
Every palette option in this project MUST obey the **70 / 30 / 10** visual hierarchy rule:

| Share | Role | Usage |
| :--- | :--- | :--- |
| **70% Dominant (Canvas / Base)** | Primary background, page canvas, negative space, base viewport | Keeps the UI breathable, high-contrast, and calm so content and 3D/animations pop without visual fatigue. |
| **30% Secondary (Surface / Structure)** | Elevated cards, bento tiles, navbar dock, terminal/code containers, borders, muted typography | Creates depth, layering, and clear separation between sections without competing with the focal point. |
| **10% Accent (Action / Focal)** | Primary CTAs, active nav indicators, 3D bot emissive eyes/antenna, hover borders, key metric highlights | Draws the eye immediately to interactive elements and key achievements. Never overused. |

### Locked 70-30-10 Palette: Obsidian + Electric Cyan
| Share | Role | Hex / Token | Usage |
| :--- | :--- | :--- | :--- |
| **70% Dominant** | Main Background / Canvas | `#090D12` | Primary page canvas, negative space, base viewport |
| **30% Secondary** | Secondary Surfaces & Structure | `#19232D` (surfaces) / `#243240` (borders) / `#94A3B8` (muted text) | Elevated editorial cards, floating dock, terminal/code containers, timeline surfaces |
| **10% Accent** | Electric Cyan | `#00D4FF` | Primary CTAs, active nav indicators, 3D bot emissive visor/antenna, spotlight highlights, key metrics |

### Locked Archetype, Typography & 3D Bot
- **UX Archetype**: **B3 — Editorial Scroll Narrative** (Oversized `Syne` display typography, staggered 3D tilt project showcase, Tracing Beam journey, persistent corner 3D Cute Mini-Bot that reacts as you scroll)
- **Typography**: `Syne` (Display/Headings), `DM Sans` (Body/UI), `JetBrains Mono` (Metadata/Tags/Code)
- **3D Companion**: **D1 — Procedural 3D Cute Mini-Bot** (`@react-three/fiber` + `@react-three/drei` + `three`) with `#00D4FF` glowing visor eyes, cursor look-at, idle float, blink cycle, and click-to-wave/jump.

---

## 3. Iconography Policy: Zero Emojis
- **STRICT RULE**: Zero Unicode emojis anywhere in code, UI copy, badges, buttons, tooltips, or documentation.
- **Approved Icon Libraries**:
  - `lucide-react` (primary crisp geometric UI icons)
  - `react-icons` (`ri`, `fi`, `si` for brand/tech stack logos)
  - `@iconscout/react-unicons` (optional supplementary UI icons)
- Every icon must inherit `currentColor` or use the 30%/10% palette tokens.

---

## 4. Typography System
- **Display / Headings**: High-character geometric or grotesk (`Space Grotesk`, `Syne`, or `Plus Jakarta Sans` via `next/font/google`).
- **Body / UI**: Clean, highly legible sans (`Inter` or `DM Sans`).
- **Code / Metadata / Tags**: Monospace (`JetBrains Mono`) for terminal readouts, timestamps, tech tags, and coordinates.

---

## 5. UX & Layout Architecture (Non-Generic Ideas)
Instead of a standard top-to-bottom stacked card page:
1. **Hero Stage with Live 3D Cute Bot**: Split-stage or interactive command-center hero where the 3D bot sits in a dedicated interactive viewport, responds to cursor tracking, and can be clicked to cycle greetings/states.
2. **Floating Dock Navigation (Aceternity Floating Dock)**: Mac-style magnifying floating dock at the bottom (or top-pill on mobile) with custom icons and tooltips.
3. **Interactive Bento Overview (About + Skills)**: Asymmetric bento grid combining bio, live status, interactive tech stack orbit/marquee, and soft-skill pills.
4. **Featured Case Studies (Interactive Spotlight + 3D Tilt)**: Podify (AI Podcast Recommender), Poll App, and CineSelect presented with interactive previews, architecture tags, and live/repo links.
5. **Tracing Beam Journey (Education & Achievements)**: Vertical scroll-linked Aceternity Tracing Beam timeline for LPU B.Tech CSE, Cyber Security Workshop, and Build-a-Thon Hackathon.
6. **Certifications & Direct Connect**: Interactive card stack / hover-effect grid for certifications and a clean, instant-feedback contact module with copy-to-clipboard actions.

---

## 6. Motion & Animation Guidelines
- **Library**: `framer-motion` (scroll-linked `useScroll` / `useTransform`, spring physics, layout transitions).
- **Performance**: Animate only `transform` and `opacity` where possible; respect `prefers-reduced-motion`.
- **Micro-interactions**: Magnetic buttons, subtle spotlight cursor tracking, staggered bento reveals, and smooth 3D bot idle breathing + cursor look-at.
