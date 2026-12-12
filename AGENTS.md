# AGENTS.md — Engineering & AI Agent Guidelines

## 1. Project Overview
- **Owner**: Jaivardhan Singh (`jaivardhan2409`)
- **Goal**: Complete ground-up portfolio rebrand in **Next.js (App Router)** with **Tailwind CSS**, **Framer Motion**, **Aceternity UI** components, and an interactive **3D Cute Bot**.
- **Repository**: `https://github.com/jaivardhan2409/portfolio`

---

## 2. Non-Negotiable Rules
1. **No Emojis**: Never insert Unicode emojis in JSX, Markdown, comments, data files, or UI strings. Always use `lucide-react`, `react-icons`, or `@iconscout/react-unicons`.
2. **70-30-10 Color Rule**: Never invent ad-hoc colors or rainbow gradients. All colors must map to CSS variables / Tailwind theme tokens defined for the chosen 70% Dominant, 30% Secondary, and 10% Accent palette in `DESIGN.md`.
3. **Anti-Generic UI/UX**: Avoid cookie-cutter centered hero + 3 identical cards + generic purple glow. Use asymmetric bento grids, scroll-linked tracing beams, interactive 3D bot reactions, and purposeful whitespace.
4. **Next.js App Router Best Practices**:
   - Use `next/font/google` for typography.
   - Keep heavy client components (`framer-motion`, `@react-three/fiber` / `three` / Spline) isolated with `'use client'` and dynamic imports (`next/dynamic` with `ssr: false` for the 3D bot) so initial SSR/load stays fast.
   - Support `next.config` static export (`output: 'export'`) if deploying to GitHub Pages, or standard Vercel/Next.js build — verify build cleanly with `npm run build`.
5. **Accessibility & Motion Safety**:
   - All interactive elements need keyboard focus states and `aria-label`s (especially icon-only dock items and 3D bot controls).
   - Wrap motion/3D fallbacks cleanly for `prefers-reduced-motion` and WebGL fallback.

---

## 3. Tech Stack & Packages
- **Framework**: Next.js (App Router, TypeScript or JavaScript — TypeScript recommended)
- **Styling**: Tailwind CSS + CSS variables for 70-30-10 tokens
- **Animations**: `framer-motion`
- **UI Primitives**: Aceternity UI patterns (`Spotlight`, `BentoGrid`, `FloatingDock`, `TracingBeam`, `CardContainer`/`3D Card`, `FlipWords` / `TextGenerateEffect`, `HoverEffect`)
- **3D Cute Bot**: `@react-three/fiber` + `@react-three/drei` + `three` (self-contained procedural 3D cute bot with cursor look-at, idle float, blink, and click reactions — zero external asset breakage) OR `@splinetool/react-spline` if user provides a custom `.splinecode` URL.
- **Icons**: `lucide-react`, `react-icons`, `@iconscout/react-unicons`

---

## 4. Content Source of Truth
Preserve and elevate Jaivardhan Singh's real profile data from the existing portfolio:
- **Name**: Jaivardhan Singh
- **Role**: Full Stack Developer | B.Tech CSE @ Lovely Professional University
- **Resume**: `/public/Jai_updated2.pdf`
- **Skills**: C++, JavaScript, C, Java, React, Next.js, Node.js, Bootstrap, MySQL
- **Soft Skills**: Problem-Solving, Team Player, Time-Management, Adaptability, Communication
- **Projects**:
  - **Podify** (Featured MVP): AI Podcast Recommender powered by Google Gemini LLM, modular LLM orchestration pipeline
  - **Poll App**: Dynamic polling platform with state management & REST APIs
  - **CineSelect**: Full-stack movie ticket booking platform (PHP, MySQL, Bootstrap, JS)
- **Education**: B.Tech CSE (LPU, CGPA 6.7), Intermediate (83%), Matriculation (78%)
- **Achievements**: Cyber Security Workshop (10 Days), Build-a-Thon Hackathon (500+ participants)
- **Certifications**: Data Structures & Algorithms (LPU, 2023), Cloud Computing (NPTEL, 2023), Java Programming (Neo Colab, 2022)
- **Contact**: `jaivardhanr107@gmail.com`, `github.com/jaivardhan2409`, `linkedin.com/in/jaivardhan2409`

---

## 5. Workflow Before Coding
1. User selects their preferred **Color Palette (70-30-10)**, **UX/Layout Archetype**, **Typography**, and **3D Bot Style** from `PRD.md`.
2. Update `PRD.md` & `DESIGN.md` with the locked choices.
3. Scaffold Next.js App Router project, configure 70-30-10 tokens, build components + 3D bot, and verify `npm run build` + visual/responsive check.
