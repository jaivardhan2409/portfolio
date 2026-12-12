"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Sparkles, Minimize2, Maximize2 } from "lucide-react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "exode-mascot": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string;
          mood?: string | number;
          colors?: string;
          moments?: string;
        },
        HTMLElement
      >;
    }
  }
}

const SECTION_CONFIG: Record<string, { moment: string; message: string }> = {
  home: { moment: "wave", message: "Welcome. Click me to say hi." },
  about: { moment: "cool", message: "Scanning C++, React & Next.js stack." },
  projects: { moment: "party", message: "Podify runs on Gemini orchestration." },
  journey: { moment: "wink", message: "Tracing LPU, Security & Hackathon logs." },
  contact: { moment: "love", message: "Inbox is open. Send a transmission." },
};

const MOMENTS = ["wave", "party", "love", "cool", "laugh", "wink"] as const;

export default function CuteBot3D({
  activeSection = "home",
}: {
  activeSection?: string;
}) {
  const mascotRef = useRef<HTMLElement | null>(null);
  const [minimized, setMinimized] = useState(false);
  const [customMsg, setCustomMsg] = useState<string | null>(null);
  const [clickCount, setClickCount] = useState(0);

  const sectionState = SECTION_CONFIG[activeSection] || SECTION_CONFIG.home;
  const displayMessage = customMsg || sectionState.message;

  const triggerMoment = (moment: string) => {
    const el = mascotRef.current as
      | (HTMLElement & {
          engine?: { setInput?: (key: string, val: unknown) => void };
        })
      | null;
    if (el?.engine?.setInput) {
      el.engine.setInput("moment", moment);
    }
  };

  useEffect(() => {
    triggerMoment(sectionState.moment);
  }, [sectionState.moment]);

  const handleMascotClick = () => {
    const nextIdx = (clickCount + 1) % MOMENTS.length;
    const nextMoment = MOMENTS[nextIdx];
    setClickCount(nextIdx);
    setCustomMsg(`Mode: ${nextMoment}`);
    triggerMoment(nextMoment);
    setTimeout(() => {
      setCustomMsg(null);
    }, 2400);
  };

  return (
    <>
      <Script src="/mascots/exode-mascot.js" strategy="afterInteractive" />

      <div className="fixed bottom-22 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {!minimized && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              className="flex flex-col items-end gap-2"
            >
              {/* Status Pill */}
              <motion.div
                key={displayMessage}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-primary)] shadow-lg backdrop-blur-md"
              >
                <Sparkles className="h-3 w-3 shrink-0 text-[var(--accent)]" />
                <span>{displayMessage}</span>
              </motion.div>

              {/* ExodeUI Web Component Mascot Viewport */}
              <div
                onClick={handleMascotClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleMascotClick();
                  }
                }}
                aria-label="Interactive 3D Tux mascot, click to trigger reaction"
                className="relative flex h-48 w-44 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-dock)] shadow-[0_16px_48px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:h-52 sm:w-48"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinimized(true);
                  }}
                  aria-label="Minimize 3D companion"
                  className="absolute right-2 top-2 z-20 flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                >
                  <Minimize2 className="h-3 w-3" />
                </button>

                <exode-mascot
                  ref={(node) => {
                    mascotRef.current = node;
                  }}
                  src="/mascots/tux.bexode"
                  mood="80"
                  moments="wave,party,love,cool,laugh,wink"
                  style={{ width: "180px", height: "180px", display: "block" }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {minimized && (
          <motion.button
            type="button"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={() => setMinimized(false)}
            aria-label="Open 3D companion"
            className="flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs text-[var(--accent)] shadow-lg backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
          >
            <Bot className="h-4 w-4" />
            <span>Tux</span>
            <Maximize2 className="h-3 w-3 text-[var(--text-muted)]" />
          </motion.button>
        )}
      </div>
    </>
  );
}
