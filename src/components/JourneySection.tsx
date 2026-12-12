"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export default function JourneySection() {
  return (
    <section
      id="certifications"
      className="relative border-t border-[var(--border-subtle)] px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Certifications
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs text-[var(--text-muted)]">
                <span>{cert.issuer}</span>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${cert.title} certificate`}
                    className="inline-flex shrink-0 items-center gap-1 text-[var(--accent)] hover:underline"
                  >
                    Link
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
