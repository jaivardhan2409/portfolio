"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Radio } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { PROJECTS } from "@/data/portfolio";

export default function ProjectsSection() {
  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-subtle)] px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
              Selected Work
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Staggered 3D Showcase
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed text-[var(--text-muted)]">
            Hover any card to inspect spatial depth. Built with modular architecture, clean state pipelines, and production-grade APIs.
          </p>
        </motion.div>

        {/* Featured Case Study: Podify */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <CardContainer containerClassName="w-full" className="w-full">
              <CardBody className="grid w-full gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-xl lg:grid-cols-12 lg:p-10">
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <CardItem translateZ={30} className="mb-4 flex items-center gap-3">
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {featured.index} / FEATURED MVP
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface-alt)] px-3 py-1 font-mono text-[11px] text-[var(--accent)]">
                        <Sparkles className="h-3 w-3" />
                        Google Gemini LLM
                      </span>
                    </CardItem>

                    <CardItem translateZ={45}>
                      <h3 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                        {featured.title}
                      </h3>
                      <p className="mt-1 font-mono text-sm text-[var(--accent)]">
                        {featured.subtitle}
                      </p>
                    </CardItem>

                    <CardItem translateZ={30}>
                      <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
                        {featured.description}
                      </p>
                    </CardItem>

                    {featured.metrics && (
                      <CardItem translateZ={25} className="mt-6 space-y-2">
                        {featured.metrics.map((metric) => (
                          <div
                            key={metric}
                            className="flex items-center gap-2.5 font-mono text-xs text-[var(--text-secondary)]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                            <span>{metric}</span>
                          </div>
                        ))}
                      </CardItem>
                    )}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
                    <CardItem translateZ={25} className="flex flex-wrap gap-2">
                      {featured.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </CardItem>

                    <CardItem translateZ={40} className="flex items-center gap-3">
                      <a
                        href={featured.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <FiGithub className="h-3.5 w-3.5" />
                        Source
                      </a>
                      <a
                        href={featured.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-contrast)] transition-shadow hover:shadow-[0_0_20px_var(--accent-glow)]"
                      >
                        Live Preview
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </CardItem>
                  </div>
                </div>

                {/* Interactive Audio Wave / LLM Pipeline Visual */}
                <CardItem
                  translateZ={60}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-6 lg:col-span-5"
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 font-mono text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-2 text-[var(--accent)]">
                      <Radio className="h-4 w-4 animate-pulse" />
                      LLM_PIPELINE_ACTIVE
                    </span>
                    <span>v2.0</span>
                  </div>

                  <div className="my-10 flex h-32 items-end justify-center gap-1.5 px-2">
                    {[35, 62, 48, 88, 70, 95, 55, 78, 42, 84, 65, 92, 50, 74, 40].map(
                      (height, idx) => (
                        <motion.div
                          key={idx}
                          animate={{
                            height: [`${height * 0.6}%`, `${height}%`, `${height * 0.55}%`],
                          }}
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            delay: idx * 0.08,
                            ease: "easeInOut",
                          }}
                          className="w-2 rounded-full bg-gradient-to-t from-[var(--bg-surface)] via-[var(--accent)]/70 to-[var(--accent)]"
                        />
                      )
                    )}
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    <div className="text-[var(--text-muted)]">pipeline.orchestrate()</div>
                    <div className="mt-1 text-[var(--accent)]">
                      &gt; Match confidence: 98.4%
                    </div>
                  </div>
                </CardItem>
              </CardBody>
            </CardContainer>
          </motion.div>
        )}

        {/* Staggered Secondary Projects */}
        <div className="grid gap-8 md:grid-cols-2">
          {secondary.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className={idx % 2 === 1 ? "md:mt-12" : ""}
            >
              <CardContainer containerClassName="w-full" className="w-full">
                <CardBody className="flex h-full flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-sm transition-colors hover:border-[var(--accent)]">
                  <div>
                    <CardItem
                      translateZ={25}
                      className="mb-4 flex items-center justify-between"
                    >
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {project.index} / PROJECT
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <FiGithub className="h-4 w-4" />
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live preview`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </CardItem>

                    <CardItem translateZ={40}>
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                        {project.subtitle}
                      </p>
                    </CardItem>

                    <CardItem translateZ={25}>
                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.description}
                      </p>
                    </CardItem>
                  </div>

                  <CardItem
                    translateZ={20}
                    className="mt-8 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-5"
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </CardItem>
                </CardBody>
              </CardContainer>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
