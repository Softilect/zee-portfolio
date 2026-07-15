"use client";

import { motion, useReducedMotion } from "framer-motion";

type MarqueeProps = {
  items: string[];
  speed?: number;
};

export function Marquee({ items, speed = 28 }: MarqueeProps) {
  const reduce = useReducedMotion();
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-border/80 bg-surface/60 py-4 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />
      <motion.div
        className="flex w-max gap-8"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={
          reduce
            ? undefined
            : { duration: speed, repeat: Infinity, ease: "linear" }
        }
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-slate/70"
          >
            {item}
            <span className="h-1 w-1 rounded-full bg-signal-violet/50" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
