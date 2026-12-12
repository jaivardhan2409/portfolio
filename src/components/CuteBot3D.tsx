"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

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
  certifications: {
    moment: "wink",
    message: "Verified DSA, Cloud & Java credentials.",
  },
  contact: { moment: "love", message: "Inbox is open. Send a transmission." },
};

const MOMENTS = ["wave", "party", "love", "cool", "laugh", "wink"] as const;

export default function CuteBot3D({
  activeSection = "home",
}: {
  activeSection?: string;
}) {
  const mascotRef = useRef<HTMLElement | null>(null);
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

      <div className="fixed bottom-20 right-3 z-40 flex flex-col items-end gap-1 sm:bottom-5 sm:right-5">
        <motion.div
          key={displayMessage}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-primary)] shadow-md backdrop-blur-md"
        >
          <Sparkles className="h-3 w-3 shrink-0 text-[var(--accent)]" />
          <span>{displayMessage}</span>
        </motion.div>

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
          className="cursor-pointer bg-transparent"
        >
          <exode-mascot
            ref={(node) => {
              mascotRef.current = node;
            }}
            src="/mascots/tux.bexode"
            mood="80"
            moments="wave,party,love,cool,laugh,wink"
            className="h-[115px] w-[115px] sm:h-[175px] sm:w-[175px]"
            style={{
              display: "block",
              background: "transparent",
            }}
          />
        </div>
      </div>
    </>
  );
}
