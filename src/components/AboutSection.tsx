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
  "C++": <SiCplusplus className="h-4 w-4 text-[#00D4FF]" />,
  JavaScript: <SiJavascript className="h-4 w-4 text-[#00D4FF]" />,
  TypeScript: <SiTypescript className="h-4 w-4 text-[#00D4FF]" />,
  Java: <FaJava className="h-4 w-4 text-[#00D4FF]" />,
  C: <SiC className="h-4 w-4 text-[#00D4FF]" />,
  React: <SiReact className="h-4 w-4 text-[#00D4FF]" />,
  "Next.js": <SiNextdotjs className="h-4 w-4 text-[#00D4FF]" />,
  "Node.js": <SiNodedotjs className="h-4 w-4 text-[#00D4FF]" />,
  Bootstrap: <SiBootstrap className="h-4 w-4 text-[#00D4FF]" />,
  MySQL: <SiMysql className="h-4 w-4 text-[#00D4FF]" />,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-3"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00D4FF]">
            Chapter 01 / Engineering Profile
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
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
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#19232D] p-8 lg:col-span-6"
          >
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#090D12] text-[#00D4FF]">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-100">
                  Background &amp; Craft
                </h3>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-400">
                Core Attributes
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#090D12] px-3.5 py-1.5 font-mono text-xs text-slate-200"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#00D4FF]" />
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
            className="rounded-3xl border border-white/10 bg-[#19232D] p-8 lg:col-span-6"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#090D12] text-[#00D4FF]">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-100">
                  Technical Arsenal
                </h3>
                <p className="font-mono text-xs text-slate-400">
                  Languages, frameworks &amp; data systems
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2">
              {TECH_STACK.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#090D12] px-4 py-3.5 transition-colors hover:border-[#00D4FF]/50"
                >
                  <div className="flex items-center gap-3">
                    {TECH_ICON_MAP[tech.name]}
                    <span className="font-medium text-slate-100">
                      {tech.name}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 group-hover:text-[#00D4FF]">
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
