"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { SprintStage } from "@/lib/content";
import { FloatingSprintCard } from "@/components/story/StoryTimeline";

const panels = [
  { label: "Backlog", metric: "12 tickets", bg: "bg-accent-orange/10", text: "text-accent-orange" },
  { label: "Sprint 14", metric: "8 in flight", bg: "bg-accent-purple/10", text: "text-accent-purple" },
  { label: "Velocity", metric: "+60%", bg: "bg-accent-blue/10", text: "text-accent-blue" },
  { label: "Release", metric: "v2.4.0", bg: "bg-cycle-teal/10", text: "text-cycle-teal" },
];

type FloatingDashboardProps = {
  stage: SprintStage;
};

export function FloatingDashboard({ stage }: FloatingDashboardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 4]);

  return (
    <div ref={ref} className="relative hidden lg:block">
      <motion.div style={reduce ? undefined : { y, rotate }} className="relative ml-8">
        <div className="absolute -left-10 top-6 z-20 w-[200px]">
          <FloatingSprintCard stage={stage} />
        </div>

        <div className="glass-card relative overflow-hidden rounded-3xl p-1">
          <div className="rounded-[22px] bg-white/60 p-5 backdrop-blur-sm">
            <div className="mb-4 flex items-center gap-2 border-b border-black/5 pb-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[10px] text-slate/60">delivery.za — dashboard</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {panels.map((panel, i) => (
                <motion.div
                  key={panel.label}
                  className={`rounded-2xl border border-black/5 p-4 ${panel.bg}`}
                  initial={reduce ? false : { opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-20%" }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-mono text-[9px] uppercase tracking-wider opacity-70">
                    {panel.label}
                  </p>
                  <p className={`mt-1 font-display text-xl font-semibold ${panel.text}`}>
                    {panel.metric}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-4 h-24 overflow-hidden rounded-2xl border border-black/5 bg-gradient-to-r from-accent-purple/5 via-accent-blue/5 to-accent-orange/5 p-3"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              whileInView={reduce ? undefined : { opacity: 1, height: 96 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <p className="font-mono text-[9px] uppercase tracking-wider text-slate/50">
                Burn-down
              </p>
              <svg viewBox="0 0 200 40" className="mt-2 h-12 w-full" aria-hidden="true">
                <motion.polyline
                  fill="none"
                  stroke="#5B4CF0"
                  strokeWidth="2"
                  points="0,35 30,28 60,30 90,18 120,22 150,10 180,14 200,8"
                  initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
                  whileInView={reduce ? undefined : { pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1, duration: 1.2 }}
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
