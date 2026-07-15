"use client";

import { motion, useReducedMotion } from "framer-motion";

export function GlassPmBackground() {
  const reduce = useReducedMotion();

  const columns = [
    { title: "BACKLOG", items: 4, color: "border-accent-orange/30" },
    { title: "IN PROGRESS", items: 3, color: "border-accent-purple/30" },
    { title: "IN REVIEW", items: 2, color: "border-accent-blue/30" },
    { title: "DONE", items: 3, color: "border-cycle-teal/30" },
  ];

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-50"
      aria-hidden="true"
    >
      <div className="glass-pm-bg absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-transparent to-white/60" />

      <motion.div
        className="absolute left-[5%] top-[12%] w-[min(90%,1100px)] -rotate-1 rounded-3xl border border-white/60 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.06)]"
        style={{ background: "rgba(255,255,255,0.35)", backdropFilter: "blur(24px)" }}
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-4 flex items-center justify-between border-b border-black/5 pb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate/70">
            Sprint Board · Q3 Delivery
          </span>
          <div className="flex gap-2">
            <span className="h-2 w-2 rounded-full bg-accent-orange/60" />
            <span className="h-2 w-2 rounded-full bg-accent-purple/60" />
            <span className="h-2 w-2 rounded-full bg-accent-blue/60" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title} className={`rounded-2xl border bg-white/40 p-3 ${col.color}`}>
              <p className="mb-3 font-mono text-[9px] uppercase tracking-wider text-slate/60">
                {col.title}
              </p>
              <div className="space-y-2">
                {Array.from({ length: col.items }).map((_, i) => (
                  <div
                    key={i}
                    className="h-10 rounded-xl border border-white/80 bg-white/55 shadow-sm"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="absolute -right-8 bottom-[18%] hidden w-64 rounded-2xl border border-white/60 bg-white/40 p-4 shadow-lg backdrop-blur-xl lg:block"
        animate={reduce ? undefined : { y: [0, 10, 0], x: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <p className="font-mono text-[9px] uppercase tracking-wider text-slate/60">Velocity</p>
        <p className="font-display text-2xl font-semibold text-ink">+60%</p>
      </motion.div>
    </div>
  );
}
