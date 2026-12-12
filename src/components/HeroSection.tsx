"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Terminal, MapPin } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { FlipWords } from "@/components/ui/flip-words";
import { PROFILE } from "@/data/portfolio";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 pb-20 pt-10 sm:px-10 lg:px-16"
    >
      <Spotlight className="-top-32 left-0 md:-top-20 md:left-40" fill="#00D4FF" />

      {/* Editorial Top Bar */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"
      >
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]" />
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-300">
            {PROFILE.handle}.me
          </span>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs text-slate-400">
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-[#00D4FF]" />
            {PROFILE.university}
          </span>
          <span className="rounded-full border border-[#00D4FF]/30 bg-[#19232D] px-3 py-1 text-[#00D4FF]">
            AVAILABLE FOR ROLES
          </span>
        </div>
      </motion.header>

      {/* Oversized Editorial Headline */}
      <div className="relative z-10 my-auto py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-slate-400"
        >
          <Terminal className="h-4 w-4 text-[#00D4FF]" />
          <span>Chapter 00 / Identity</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl font-extrabold leading-[0.94] tracking-tight text-slate-100 sm:text-7xl md:text-8xl lg:text-[6.5rem]"
        >
          JAIVARDHAN
          <br />
          SINGH<span className="text-[#00D4FF]">.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <div className="font-display text-2xl font-semibold text-slate-200 sm:text-3xl">
              <FlipWords words={PROFILE.rolesRotating} />
            </div>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {PROFILE.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#00D4FF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#090D12] transition-all hover:shadow-[0_0_28px_rgba(0,212,255,0.45)]"
            >
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              Resume PDF
            </a>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#19232D] px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-slate-200 transition-colors hover:border-[#00D4FF]/60 hover:text-[#00D4FF]"
            >
              Explore Work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Editorial Footer Meta */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 font-mono text-xs text-slate-500"
      >
        <span>70 / 30 / 10 OBSIDIAN &amp; ELECTRIC CYAN SYSTEM</span>
        <span>SCROLL TO EXPLORE NARRATIVE</span>
      </motion.div>
    </section>
  );
}
