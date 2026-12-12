"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, CheckCircle2 } from "lucide-react";
import {
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiBootstrap,
  SiMysql,
  SiC,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { PROFILE, SOFT_SKILLS, TECH_STACK } from "@/data/portfolio";

const TECH_ICON_MAP: Record<string, React.ReactNode> = {
  "C++": <SiCplusplus className="h-4 w-4 text-[var(--accent)]" />,
  JavaScript: <SiJavascript className="h-4 w-4 text-[var(--accent)]" />,
  TypeScript: <SiTypescript className="h-4 w-4 text-[var(--accent)]" />,
  Java: <FaJava className="h-4 w-4 text-[var(--accent)]" />,
  C: <SiC className="h-4 w-4 text-[var(--accent)]" />,
  React: <SiReact className="h-4 w-4 text-[var(--accent)]" />,
  "Next.js": <SiNextdotjs className="h-4 w-4 text-[var(--accent)]" />,
  "Node.js": <SiNodedotjs className="h-4 w-4 text-[var(--accent)]" />,
  Bootstrap: <SiBootstrap className="h-4 w-4 text-[var(--accent)]" />,
  MySQL: <SiMysql className="h-4 w-4 text-[var(--accent)]" />,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-subtle)] px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-3"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
            About Me
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Precision code meets kinetic interfaces.
          </h2>
        </motion.div>

        {/* Editorial Split */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-sm lg:col-span-6"
          >
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-surface-alt)] text-[var(--accent)]">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Background &amp; Craft
                </h3>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                Core Attributes
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Technical Arsenal Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-sm lg:col-span-6"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-surface-alt)] text-[var(--accent)]">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Technical Arsenal
                </h3>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Languages, frameworks &amp; data systems
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {TECH_STACK.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3.5 transition-colors hover:border-[var(--accent)]"
                >
                  <div className="flex items-center gap-3">
                    {TECH_ICON_MAP[tech.name]}
                    <span className="font-medium text-[var(--text-primary)]">
                      {tech.name}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] group-hover:text-[var(--accent)]">
                    {tech.category}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
