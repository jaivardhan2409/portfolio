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
  href?: string;
  external?: boolean;
  onClick?: () => void;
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
        "fixed bottom-5 left-1/2 z-50 flex h-14 -translate-x-1/2 items-end gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-dock)] px-3.5 pb-2.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.22)]",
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
  onClick,
}: {
  mouseX: MotionValue<number>;
  title: string;
  icon: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-130, 0, 130], [38, 56, 38]);
  const heightSync = useTransform(distance, [-130, 0, 130], [38, 56, 38]);

  const width = useSpring(widthSync, { mass: 0.1, stiffness: 180, damping: 14 });
  const height = useSpring(heightSync, { mass: 0.1, stiffness: 180, damping: 14 });

  const innerContent = (
    <>
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 4, x: "-50%" }}
            className="pointer-events-none absolute -top-9 left-1/2 whitespace-nowrap rounded-md border border-[var(--border-accent)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] shadow-lg"
          >
            {title}
          </motion.span>
        )}
      </AnimatePresence>
      <span className="flex h-4 w-4 items-center justify-center">{icon}</span>
    </>
  );

  const sharedClass =
    "relative flex aspect-square items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]";

  return (
    <motion.div
      ref={ref}
      style={{ width, height }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-center justify-center"
    >
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          aria-label={title}
          className={cn(sharedClass, "h-full w-full cursor-pointer")}
        >
          {innerContent}
        </button>
      ) : (
        <a
          href={href || "#"}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          aria-label={title}
          className={cn(sharedClass, "h-full w-full")}
        >
          {innerContent}
        </a>
      )}
    </motion.div>
  );
}
