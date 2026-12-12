"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Calendar, ShieldCheck } from "lucide-react";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { CERTIFICATIONS, JOURNEY } from "@/data/portfolio";

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="relative border-t border-[var(--border-subtle)] px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
            Timeline
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Education &amp; Milestones
          </h2>
        </motion.div>

        {/* Tracing Beam Timeline */}
        <TracingBeam className="max-w-5xl">
          <div className="space-y-8">
            {JOURNEY.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm transition-colors hover:border-[var(--accent)] sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface-alt)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    {item.category === "Education" ? (
                      <BookOpen className="h-3.5 w-3.5" />
                    ) : (
                      <Award className="h-3.5 w-3.5" />
                    )}
                    {item.category}
                  </span>

                  <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {item.period}
                    </span>
                    <span className="rounded-md bg-[var(--bg-surface-alt)] px-2.5 py-1 text-[var(--accent)]">
                      {item.highlight}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  {item.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </TracingBeam>

        {/* Certifications Strip */}
        <div className="mt-24">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                Verified Credentials
              </span>
              <h3 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
                Certifications
              </h3>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 shadow-sm transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-surface-alt)] text-[var(--accent)]">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {cert.year}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {cert.category}
                  </span>
                  <h4 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h4>
                </div>

                <p className="mt-6 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs text-[var(--text-muted)]">
                  Issued by {cert.issuer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
