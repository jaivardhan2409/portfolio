"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export function TracingBeam({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end end"],
  });

  useEffect(() => {
    const updateHeight = () => {
      if (contentRef.current) {
        setSvgHeight(contentRef.current.offsetHeight);
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 0.85], [20, Math.max(svgHeight - 40, 60)]),
    { stiffness: 320, damping: 45 }
  );
  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, Math.max(svgHeight - 120, 40)]),
    { stiffness: 320, damping: 45 }
  );

  return (
    <div ref={ref} className={cn("relative mx-auto w-full", className)}>
      <div className="absolute -left-2 top-2 hidden md:block lg:-left-10">
        <div className="flex h-4 w-4 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--bg-surface)] shadow-[0_0_12px_var(--accent-glow)]">
          <div className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        </div>
        {svgHeight > 0 && (
          <svg
            viewBox={`0 0 20 ${svgHeight}`}
            width="20"
            height={svgHeight}
            className="ml-[7px] block"
            aria-hidden="true"
          >
            <motion.path
              d={`M 1 0 V ${svgHeight}`}
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="1.5"
            />
            <motion.path
              d={`M 1 0 V ${svgHeight}`}
              fill="none"
              stroke="url(#cyan-beam-gradient)"
              strokeWidth="2.5"
            />
            <defs>
              <motion.linearGradient
                id="cyan-beam-gradient"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={y1}
                y2={y2}
              >
                <stop stopColor="var(--accent)" stopOpacity="0" />
                <stop stopColor="var(--accent)" />
                <stop offset="0.5" stopColor="#38BDF8" />
                <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
              </motion.linearGradient>
            </defs>
          </svg>
        )}
      </div>
      <div ref={contentRef} className="md:pl-8 lg:pl-4">
        {children}
      </div>
    </div>
  );
}
