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
import { LiquidGlass } from "@/components/ui/liquid-glass";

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
  const navRef = useRef<HTMLElement>(null);
  const [tooltip, setTooltip] = useState<{ title: string; left: number } | null>(
    null
  );

  const handleIconHover = (title: string | null, el: HTMLDivElement | null) => {
    if (!title || !el || !navRef.current) {
      setTooltip(null);
      return;
    }
    const navRect = navRef.current.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setTooltip({
      title,
      left: elRect.left - navRect.left + elRect.width / 2,
    });
  };

  return (
    <motion.nav
      ref={navRef}
      aria-label="Primary portfolio navigation"
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => {
        mouseX.set(Infinity);
        setTooltip(null);
      }}
      className={cn("fixed bottom-5 left-1/2 z-50 -translate-x-1/2", className)}
    >
      {/* Floating Tooltip rendered outside LiquidGlass overflow-hidden */}
      <AnimatePresence>
        {tooltip && (
          <motion.span
            key={tooltip.title}
            initial={{ opacity: 0, y: 6, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 4, x: "-50%" }}
            style={{ left: tooltip.left }}
            className="pointer-events-none absolute -top-10 z-50 whitespace-nowrap rounded-lg border border-[var(--border-accent)] bg-[var(--bg-surface)]/95 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] shadow-lg backdrop-blur-md"
          >
            {tooltip.title}
          </motion.span>
        )}
      </AnimatePresence>

      <LiquidGlass
        tint={0.14}
        scale={34}
        bevelDepth={14}
        aberration={3}
        frost={0.75}
        radius={24}
        className="max-w-[calc(100vw-1.25rem)] shadow-[0_14px_44px_rgb(0_0_0/0.24),inset_0_1px_0_rgb(255_255_255/0.45)]"
        contentClassName="flex h-14 items-center gap-1.5 px-2.5 sm:h-16 sm:gap-2.5 sm:px-3.5"
      >
        {items.map((item) => (
          <DockIcon
            key={item.title}
            mouseX={mouseX}
            onHoverChange={handleIconHover}
            {...item}
          />
        ))}
      </LiquidGlass>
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
  onHoverChange,
}: {
  mouseX: MotionValue<number>;
  title: string;
  icon: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  onHoverChange: (title: string | null, el: HTMLDivElement | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [38, 48, 38]);
  const heightSync = useTransform(distance, [-120, 0, 120], [38, 48, 38]);

  const width = useSpring(widthSync, { mass: 0.1, stiffness: 180, damping: 14 });
  const height = useSpring(heightSync, { mass: 0.1, stiffness: 180, damping: 14 });

  const sharedClass =
    "relative flex aspect-square items-center justify-center rounded-2xl border border-white/20 bg-[var(--bg-surface-alt)]/65 text-[var(--text-primary)] backdrop-blur-md shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]";

  return (
    <motion.div
      ref={ref}
      style={{ width, height }}
      onMouseEnter={() => onHoverChange(title, ref.current)}
      onMouseLeave={() => onHoverChange(null, null)}
      className="flex items-center justify-center"
    >
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          aria-label={title}
          className={cn(sharedClass, "h-full w-full cursor-pointer")}
        >
          <span className="flex h-4 w-4 items-center justify-center">{icon}</span>
        </button>
      ) : (
        <a
          href={href || "#"}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          aria-label={title}
          className={cn(sharedClass, "h-full w-full")}
        >
          <span className="flex h-4 w-4 items-center justify-center">{icon}</span>
        </a>
      )}
    </motion.div>
  );
}
