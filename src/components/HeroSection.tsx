"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, MapPin, Moon, Sun } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { FlipWords } from "@/components/ui/flip-words";
import { useTheme } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";

export default function HeroSection() {
  const { theme, toggleTheme } = useTheme();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 pb-20 pt-10 sm:px-10 lg:px-16"
    >
      <Spotlight
        className="-top-32 left-0 md:-top-20 md:left-40"
        fill={theme === "light" ? "#0099CC" : "#00D4FF"}
      />

      {/* Editorial Top Bar */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5"
      >
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]" />
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)]">
            {PROFILE.handle}.me
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-5 font-mono text-xs text-[var(--text-muted)]">
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
            {PROFILE.university}
          </span>
          <span className="rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] px-3 py-1 text-[var(--accent)]">
            AVAILABLE FOR ROLES
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </motion.header>

      {/* Hero Main Grid */}
      <div className="relative z-10 my-auto grid items-center gap-12 py-12 lg:grid-cols-12">
        {/* Left: Compact Editorial Intro */}
        <div className="lg:col-span-7">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Jaivardhan Singh<span className="text-[var(--accent)]">.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
          >
            <FlipWords words={PROFILE.rolesRotating} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-contrast)] transition-all hover:shadow-[0_0_28px_var(--accent-glow)]"
            >
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              Resume PDF
            </a>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Explore Work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Right: Framed Profile Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:ml-auto lg:mr-0">
            <div className="absolute -inset-3 rounded-[2rem] bg-[var(--accent-glow)] opacity-35 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--bg-surface-alt)]">
                <Image
                  src="/profile.PNG"
                  alt={PROFILE.name}
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 font-mono text-[11px] text-[var(--text-muted)]">
                <span>{PROFILE.name}</span>
                <span className="text-[var(--accent)]">{PROFILE.role}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Editorial Footer Meta */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5 font-mono text-xs text-[var(--text-muted)]"
      >
        <span>FULL STACK DEVELOPER</span>
        <span>SCROLL TO EXPLORE</span>
      </motion.div>
    </section>
  );
}
