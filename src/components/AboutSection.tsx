"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Terminal,
} from "lucide-react";
import {
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMysql,
  SiC,
  SiPython,
  SiFastapi,
  SiExpress,
  SiFlask,
  SiTailwindcss,
  SiGraphql,
  SiPytorch,
  SiTensorflow,
  SiKeras,
  SiScikitlearn,
  SiOpencv,
  SiLangchain,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiLinux,
  SiGit,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { Cpu } from "lucide-react";
import { PROFILE, SKILL_GROUPS, SOFT_SKILLS } from "@/data/portfolio";

const TECH_ICON_MAP: Record<string, React.ReactNode> = {
  Python: <SiPython className="h-4 w-4 text-[var(--accent)]" />,
  TypeScript: <SiTypescript className="h-4 w-4 text-[var(--accent)]" />,
  JavaScript: <SiJavascript className="h-4 w-4 text-[var(--accent)]" />,
  "C++": <SiCplusplus className="h-4 w-4 text-[var(--accent)]" />,
  Java: <FaJava className="h-4 w-4 text-[var(--accent)]" />,
  C: <SiC className="h-4 w-4 text-[var(--accent)]" />,
  FastAPI: <SiFastapi className="h-4 w-4 text-[var(--accent)]" />,
  "Node.js": <SiNodedotjs className="h-4 w-4 text-[var(--accent)]" />,
  Express: <SiExpress className="h-4 w-4 text-[var(--accent)]" />,
  Flask: <SiFlask className="h-4 w-4 text-[var(--accent)]" />,
  "Next.js": <SiNextdotjs className="h-4 w-4 text-[var(--accent)]" />,
  React: <SiReact className="h-4 w-4 text-[var(--accent)]" />,
  "Tailwind CSS": <SiTailwindcss className="h-4 w-4 text-[var(--accent)]" />,
  GraphQL: <SiGraphql className="h-4 w-4 text-[var(--accent)]" />,
  PyTorch: <SiPytorch className="h-4 w-4 text-[var(--accent)]" />,
  TensorFlow: <SiTensorflow className="h-4 w-4 text-[var(--accent)]" />,
  Keras: <SiKeras className="h-4 w-4 text-[var(--accent)]" />,
  "Scikit-learn": <SiScikitlearn className="h-4 w-4 text-[var(--accent)]" />,
  OpenCV: <SiOpencv className="h-4 w-4 text-[var(--accent)]" />,
  LangChain: <SiLangchain className="h-4 w-4 text-[var(--accent)]" />,
  MediaPipe: <Cpu className="h-4 w-4 text-[var(--accent)]" />,
  PostgreSQL: <SiPostgresql className="h-4 w-4 text-[var(--accent)]" />,
  MySQL: <SiMysql className="h-4 w-4 text-[var(--accent)]" />,
  MongoDB: <SiMongodb className="h-4 w-4 text-[var(--accent)]" />,
  Redis: <SiRedis className="h-4 w-4 text-[var(--accent)]" />,
  Docker: <SiDocker className="h-4 w-4 text-[var(--accent)]" />,
  Linux: <SiLinux className="h-4 w-4 text-[var(--accent)]" />,
  Git: <SiGit className="h-4 w-4 text-[var(--accent)]" />,
};

const GROUP_ICON_MAP: Record<string, React.ReactNode> = {
  languages: <Terminal className="h-4 w-4 text-[var(--accent)]" />,
  "backend-web": <Code2 className="h-4 w-4 text-[var(--accent)]" />,
  "ai-ml": <Brain className="h-4 w-4 text-[var(--accent)]" />,
  "databases-infra": <Database className="h-4 w-4 text-[var(--accent)]" />,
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
          <h2 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Precision code meets kinetic interfaces.
          </h2>
        </motion.div>

        {/* Background Narrative Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-sm"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-5 flex items-center gap-3">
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

            <div className="border-t border-[var(--border-subtle)] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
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
          </div>
        </motion.div>

        {/* 4-Card Technical Arsenal Grid (Icons + Names Only) */}
        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: groupIdx * 0.08 }}
              className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 shadow-sm"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-surface-alt)]">
                  {GROUP_ICON_MAP[group.id]}
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {group.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {group.items.map((tech, idx) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.03 }}
                    whileHover={{ y: -2 }}
                    className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-2.5 transition-colors hover:border-[var(--accent)] sm:gap-3 sm:px-4 sm:py-3"
                  >
                    {TECH_ICON_MAP[tech] || (
                      <Code2 className="h-4 w-4 text-[var(--accent)]" />
                    )}
                    <span className="truncate text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                      {tech}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
