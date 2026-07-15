"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { sprintStages } from "@/lib/content";
import { SprintCard } from "@/components/SprintCard";

const timelineSteps = sprintStages.filter((s) =>
  ["hero", "backlog", "scope", "build", "ship", "support", "cta"].includes(s.id),
);

export function StoryTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 10%", "end 90%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="pointer-events-none fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <div className="relative flex flex-col gap-6">
        <div className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-border">
          <motion.div
            className="h-full w-full origin-top bg-gradient-to-b from-signal-violet via-cycle-teal to-signal-violet"
            style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
          />
        </div>
        {timelineSteps.map((step, index) => (
          <div key={step.id} className="relative flex items-center gap-3">
            <motion.div
              className="relative z-10 h-3.5 w-3.5 rounded-full border-2 border-surface bg-signal-violet shadow-[0_0_12px_rgba(91,76,240,0.45)]"
              initial={{ scale: 0.8, opacity: 0.5 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: false, amount: 0.8 }}
              transition={{ delay: index * 0.05 }}
            />
            <motion.span
              className="font-mono text-[10px] uppercase tracking-wider text-slate/60"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
            >
              {step.phase}
            </motion.span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FloatingSprintCard({
  stage,
}: {
  stage: (typeof sprintStages)[number];
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      animate={reduce ? undefined : { y: [0, -10, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      className="relative"
    >
      <div className="absolute -inset-4 rounded-2xl bg-signal-violet/10 blur-2xl" />
      <SprintCard stage={stage} />
    </motion.div>
  );
}
