# Jaivardhan Singh — Personal Developer Portfolio

Source code for my personal developer portfolio ([jaivardhan2409.me](https://www.jaivardhan2409.me/)), built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS 4**, **Framer Motion**, and **Aceternity UI** patterns.

## Highlights
- **70-30-10 Color System**: Strict Light Mode default (`#F8FAFC` / `#FFFFFF` / `#0099CC`) and Dark Mode (`#090D12` / `#19232D` / `#00D4FF`) defined in `src/app/globals.css` with a persistent theme toggle.
- **Typography**: `Syne`, `DM Sans`, and `JetBrains Mono` loaded via `next/font/google` (`display: "swap"`).
- **Aceternity UI & Liquid Glass**: `FloatingDock` with Apple-style `LiquidGlass` refraction (and lightweight fallback on mobile/low-power devices), `Spotlight`, `FlipWords`, and 3D tilt `CardContainer` project showcase.
- **Interactive 3D Mascot**: ExodeUI's `<exode-mascot>` (`Mr. Tux`) self-hosted in `public/mascots/`, loaded via `lazyOnload` on desktop (`>= 768px`) after browser idle.
- **Performance**: Static export (`output: 'export'`), WebP profile portrait (`public/profile.webp`), lazy-loaded below-the-fold sections via `next/dynamic`, and custom 404 page (`src/app/not-found.tsx`).
- **Iconography**: Vector icons via `lucide-react` and `react-icons` (zero Unicode emojis).

## Tech Stack
- **Framework**: Next.js 15 (App Router, Static Export)
- **Language**: TypeScript + React 19
- **Styling & Motion**: Tailwind CSS 4, Framer Motion
- **Icons**: `lucide-react`, `react-icons`

## Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/jaivardhan2409/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```

4. **Build static export:**
   ```bash
   npm run build
   ```
   The static output is generated in `./out`.

## Deployment
- **GitHub Pages**: Automatically builds and deploys `./out` on pushes to `main` via `.github/workflows/deploy.yml`, using `CNAME` (`jaivardhan2409.me`).
- **Vercel**: Also supports zero-config deployment from `main`.

## Customization
- **Content**: Update profile details, categorized skills, projects, and certifications in `src/data/portfolio.ts`.
- **Theme Tokens**: Adjust Light/Dark 70-30-10 CSS variables in `src/app/globals.css`.
- **Design & Agent Guidelines**: See `PRD.md`, `DESIGN.md`, and `AGENTS.md`.
