"use client";

import React, { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { motion } from "framer-motion";
import { ArrowLeft, Compass, FolderGit2 } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { useTheme } from "@/components/ThemeProvider";

export default function NotFoundView() {
  const { theme } = useTheme();
  const [clicks, setClicks] = useState(0);
  const mascotPrompts = [
    "Route not found. Let us head back.",
    "Tux checked every folder. Nothing here.",
    "404 coordinates missing.",
  ];

  return (
    <>
      <Script src="/mascots/exode-mascot.js" strategy="afterInteractive" />

      <main className="editorial-grid relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--bg-dominant)] px-6 py-16 text-[var(--text-primary)]">
        <Spotlight
          className="-top-32 left-0 md:-top-20 md:left-40"
          fill={theme === "light" ? "#0099CC" : "#00D4FF"}
        />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
          {/* Interactive Mascot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            onClick={() => setClicks((c) => c + 1)}
            className="mb-2 cursor-pointer"
          >
            <exode-mascot
              src="/mascots/tux.bexode"
              mood="65"
              moments="wink,wave,laugh"
              style={{
                width: "160px",
                height: "160px",
                display: "block",
                background: "transparent",
              }}
            />
          </motion.div>

          <motion.div
            key={clicks}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] shadow-sm"
          >
            <Compass className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{mascotPrompts[clicks % mascotPrompts.length]}</span>
          </motion.div>

          {/* Oversized 404 */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-display text-7xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-9xl"
          >
            404<span className="text-[var(--accent)]">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-md text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            This route does not exist on the map. Jump back to the main
            portfolio or explore featured projects.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-contrast)] transition-all hover:shadow-[0_0_28px_var(--accent-glow)]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              Return Home
            </Link>

            <Link href="/#projects" className="group inline-block rounded-full">
              <LiquidGlass
                tint={0.14}
                scale={28}
                bevelDepth={10}
                aberration={2}
                frost={0.6}
                className="shadow-[0_10px_30px_rgb(0_0_0/0.16),inset_0_1px_0_rgb(255_255_255/0.4)]"
                contentClassName="inline-flex items-center gap-2 px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]"
              >
                <FolderGit2 className="h-4 w-4" />
                View Projects
              </LiquidGlass>
            </Link>
          </motion.div>
        </div>
      </main>
    </>
  );
}
