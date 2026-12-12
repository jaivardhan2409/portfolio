"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, Send, ArrowUpRight } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border-subtle)] px-6 pb-32 pt-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
            Direct Connect
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl">
            Let&apos;s build something sharp.
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Channels */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-sm">
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                Open to full-stack engineering roles, collaborative builds, and
                interesting technical conversations. Reach out directly or copy
                my email below.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 text-sm text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--accent)]" />
                    <span className="font-mono text-xs sm:text-sm">
                      {PROFILE.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4 text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span className="flex items-center gap-3 font-mono text-xs sm:text-sm">
                    <FiGithub className="h-4 w-4 text-[var(--accent)]" />
                    github.com/jaivardhan2409
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4 text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span className="flex items-center gap-3 font-mono text-xs sm:text-sm">
                    <FiLinkedin className="h-4 w-4 text-[var(--accent)]" />
                    linkedin.com/in/jaivardhan2409
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-8 py-5 font-mono text-xs text-[var(--text-muted)] shadow-sm">
              <span>{new Date().getFullYear()} Jaivardhan Singh. Built with Next.js, Aceternity UI &amp; React Three Fiber.</span>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-sm lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-contrast)] transition-shadow hover:shadow-[0_0_24px_var(--accent-glow)] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Send Message
              </button>

              {submitted && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]"
                >
                  <Check className="h-4 w-4" />
                  Transmission received. I will respond shortly.
                </motion.span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
