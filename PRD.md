# PRD.md — Portfolio Rebrand Product Requirements Document

## 1. Product Vision
Rebrand Jaivardhan Singh's portfolio from scratch into a distinctive, interactive **Next.js** web experience powered by **Aceternity UI** motion components, a **70-30-10 color system**, custom **vector iconography (zero emojis)**, and an interactive **3D Cute Bot** companion.

---

## 2. Core Requirements
- **Framework**: Next.js (App Router) + Tailwind CSS + Framer Motion
- **UI System**: Aceternity UI components adapted to the selected 70-30-10 palette
- **Color Rule**: Strict 70% Dominant / 30% Secondary / 10% Accent distribution
- **Iconography**: Strictly `lucide-react`, `react-icons`, and/or `@iconscout/react-unicons` — **zero emojis anywhere**
- **3D Element**: Interactive 3D cute bot (follows cursor, blinks, animates on click/hover, reacts to sections)
- **Non-Generic UX**: Distinct from standard AI-generated portfolios (no generic purple gradients or repetitive stacked cards)
- **Existing Assets**: Keep `/public/Jai_updated2.pdf` resume download and `CNAME` if needed

---

## 3. Locked Design Selections

| Category | Selected Option | Details |
| :--- | :--- | :--- |
| **A. 70-30-10 Color Palette** | **Obsidian + Electric Cyan** | 70% Main Background `#090D12` / 30% Secondary Surfaces `#19232D` / 10% Accent `#00D4FF` |
| **B. UI / UX Archetype** | **B3: Editorial Scroll Narrative** | Oversized `Syne` display typography + staggered 3D tilt showcase + Tracing Beam journey + persistent corner 3D Cute Bot |
| **C. Typography Pairing** | **C2: Syne + DM Sans + JetBrains Mono** | Loaded via `next/font/google` |
| **D. 3D Cute Bot** | **D1: Procedural 3D Cute Mini-Bot** | React Three Fiber + Drei (`three`), `#00D4FF` glowing visor eyes, cursor tracking, blink cycle, click wave/jump |

---

## 4. Functional Sections & Aceternity UI Mapping
1. **Navigation**: Aceternity `FloatingDock` with custom `lucide-react` icons (Home, About, Projects, Journey, Certs, Contact, Resume).
2. **Hero**: Aceternity `Spotlight` + `FlipWords` / `TextGenerateEffect` + interactive **3D Cute Bot** stage + Resume & Contact CTAs.
3. **About & Technical Arsenal**: Aceternity `BentoGrid` combining bio, soft skills, and animated tech-stack badges (`react-icons` logos).
4. **Projects**:
   - Featured **Podify** showcase with Aceternity `CardContainer` (3D tilt) + interactive audio-wave/LLM pipeline preview.
   - **Poll App** & **CineSelect** interactive cards with hover spotlight.
5. **Journey (Education & Achievements)**: Aceternity `TracingBeam` vertical timeline.
6. **Certifications**: Aceternity `HoverEffect` interactive card grid.
7. **Contact & Footer**: Instant email copy, social links (`GitHub`, `LinkedIn`), and interactive message form with clean toast feedback (using custom icons, no `alert()`).

---

## 5. Success Criteria
- Zero emojis in the entire codebase and rendered UI.
- Clear 70-30-10 color balance verified across light/dark surfaces and accents.
- Smooth 60fps animations + responsive layout across mobile, tablet, and desktop.
- Interactive 3D Cute Bot loads cleanly and responds to user input.
- Clean `npm run build` in Next.js with no TypeScript/ESLint errors.
