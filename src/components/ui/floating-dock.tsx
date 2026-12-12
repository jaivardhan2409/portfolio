"use client";
import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface DockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
  external?: boolean;
}

export function FloatingDock({
  items,
  className,
}: {
  items: DockItem[];
  className?: string;
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.nav
      aria-label="Primary portfolio navigation"
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "fixed bottom-5 left-1/2 z-50 flex h-14 -translate-x-1/2 items-end gap-2.5 rounded-2xl border border-white/10 bg-[#19232D]/85 px-3.5 pb-2.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)]",
        className
      )}
    >
      {items.map((item) => (
        <DockIcon key={item.title} mouseX={mouseX} {...item} />
      ))}
    </motion.nav>
  );
}

function DockIcon({
  mouseX,
  title,
  icon,
  href,
  external,
}: {
  mouseX: MotionValue<number>;
  title: string;
  icon: React.ReactNode;
  href: string;
  external?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-130, 0, 130], [38, 56, 38]);
  const heightSync = useTransform(distance, [-130, 0, 130], [38, 56, 38]);

  const width = useSpring(widthSync, { mass: 0.1, stiffness: 180, damping: 14 });
  const height = useSpring(heightSync, { mass: 0.1, stiffness: 180, damping: 14 });

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      aria-label={title}
      style={{ width, height }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex aspect-square items-center justify-center rounded-xl border border-white/10 bg-[#090D12]/90 text-slate-300 transition-colors hover:border-[#00D4FF]/60 hover:text-[#00D4FF]"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 4, x: "-50%" }}
            className="pointer-events-none absolute -top-9 left-1/2 whitespace-nowrap rounded-md border border-[#00D4FF]/30 bg-[#19232D] px-2.5 py-1 font-mono text-[11px] text-slate-100 shadow-lg"
          >
            {title}
          </motion.span>
        )}
      </AnimatePresence>
      <span className="flex h-4 w-4 items-center justify-center">{icon}</span>
    </motion.a>
  );
}
