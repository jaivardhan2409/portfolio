"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldAlert, Calendar } from "lucide-react";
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
            <h2 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed text-[var(--text-muted)]">
            Hover any card to inspect spatial depth. Built with modular architecture, clean state pipelines, and production-grade APIs.
          </p>
        </motion.div>

        {/* Featured Project: Threat Variance Authority */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <CardContainer containerClassName="w-full" className="w-full">
              <CardBody className="grid w-full gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xl sm:gap-8 sm:p-8 lg:grid-cols-12 lg:p-10">
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <CardItem
                      translateZ={30}
                      className="mb-4 flex flex-wrap items-center gap-3"
                    >
                      {featured.date && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)]">
                          <Calendar className="h-3.5 w-3.5" />
                          {featured.date}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface-alt)] px-3 py-1 font-mono text-[11px] text-[var(--accent)]">
                        <ShieldAlert className="h-3 w-3" />
                        Email Forensics &amp; ML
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

                    {featured.highlights && (
                      <CardItem translateZ={25} className="mt-5 space-y-2.5">
                        {featured.highlights.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                            <span>{item}</span>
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
                        Live Link
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </CardItem>
                  </div>
                </div>

                {/* Interactive Forensics Verdict Visual */}
                <CardItem
                  translateZ={60}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-6 lg:col-span-5"
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 font-mono text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-2 text-[var(--accent)]">
                      <ShieldAlert className="h-4 w-4" />
                      DISTILBERT_SCORER
                    </span>
                    <span>STIX 2.1</span>
                  </div>

                  <div className="my-8 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
                      <span className="text-[var(--text-muted)]">SPF / DKIM / DMARC</span>
                      <span className="text-[var(--accent)]">VERIFIED</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
                      <span className="text-[var(--text-muted)]">Relay-Chain Hop Map</span>
                      <span className="text-[var(--text-primary)]">TRACED</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
                      <span className="text-[var(--text-muted)]">Phishing Classifier F1</span>
                      <span className="text-[var(--accent)]">98%+</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    <div className="text-[var(--text-muted)]">docker compose up --offline</div>
                    <div className="mt-1 text-[var(--accent)]">
                      &gt; IOCs + PDF verdict exported
                    </div>
                  </div>
                </CardItem>
              </CardBody>
            </CardContainer>
          </motion.div>
        )}

        {/* Secondary Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {secondary.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={idx % 2 === 1 ? "md:mt-10" : ""}
            >
              <CardContainer containerClassName="w-full" className="w-full">
                <CardBody className="flex h-full flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-sm transition-colors hover:border-[var(--accent)]">
                  <div>
                    <CardItem
                      translateZ={25}
                      className="mb-4 flex items-center justify-between gap-2"
                    >
                      {project.date ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)]">
                          <Calendar className="h-3.5 w-3.5" />
                          {project.date}
                        </span>
                      ) : (
                        <span />
                      )}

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
                          aria-label={`${project.title} live link`}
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
                      {project.highlights && (
                        <ul className="mt-4 space-y-2">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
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
